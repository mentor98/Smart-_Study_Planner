import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 1. AI Study Schedule Generator & Rescheduler
app.post("/api/ai/plan", async (req, res) => {
  try {
    const { subjects, assignments, exams, preferences, missedSessions } = req.body;
    const ai = getAIClient();

    const prompt = `You are an expert AI Study Planner. Create a optimized, realistic daily study schedule based on the student's current workload and preferences.

Subjects: ${JSON.stringify(subjects || [])}
Assignments & Deadlines: ${JSON.stringify(assignments || [])}
Exams & Dates: ${JSON.stringify(exams || [])}
Preferences & Constraints: ${JSON.stringify(preferences || { preferredHours: "8 AM - 8 PM", maxHoursPerDay: 5, breakMinutes: 15 })}
${missedSessions ? `Missed Sessions to Reschedule: ${JSON.stringify(missedSessions)}` : ""}

Generate a detailed schedule for today and tomorrow with specific time slots, study topics, priorities, and break times. Ensure weak subjects receive extra focus before upcoming exams or deadlines.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A high-level summary of the generated schedule strategy" },
            sessions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  day: { type: Type.STRING, description: "e.g. Today or Tomorrow" },
                  timeSlot: { type: Type.STRING, description: "e.g. 09:00 AM - 10:30 AM" },
                  subject: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  type: { type: Type.STRING, description: "e.g., Deep Study, Practice Questions, Revision, Assignment Work, Exam Prep, Flashcards" },
                  durationMinutes: { type: Type.INTEGER },
                  priority: { type: Type.STRING, description: "High, Medium, or Low" },
                  isBreak: { type: Type.BOOLEAN },
                  notes: { type: Type.STRING }
                },
                required: ["timeSlot", "subject", "topic", "type", "durationMinutes", "priority"]
              }
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "sessions", "recommendations"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json({ success: true, data: result });
  } catch (error: any) {
    console.error("AI Planner Error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to generate AI plan" });
  }
});

// 2. AI Note Summarizer & Concept Extractor
app.post("/api/ai/summarize", async (req, res) => {
  try {
    const { noteContent, subject } = req.body;
    if (!noteContent || typeof noteContent !== "string") {
      return res.status(400).json({ success: false, error: "noteContent string is required." });
    }

    const ai = getAIClient();

    const prompt = `Analyze the following student study note for subject "${subject || 'General'}".
Extract key insights, produce a clear summary, highlight key formulas/concepts, list key terms with definitions, simplified explanation, and create practice flashcards & multiple choice quiz items.

Note Content:
${noteContent}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
            formulas: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyTerms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  definition: { type: Type.STRING }
                },
                required: ["term", "definition"]
              }
            },
            simplifiedExplanation: { type: Type.STRING },
            suggestedFlashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  front: { type: Type.STRING },
                  back: { type: Type.STRING },
                  category: { type: Type.STRING }
                },
                required: ["front", "back"]
              }
            },
            quizQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING }
                },
                required: ["question", "options", "correctIndex", "explanation"]
              }
            }
          },
          required: ["summary", "keyConcepts", "simplifiedExplanation", "suggestedFlashcards", "quizQuestions"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json({ success: true, data: result });
  } catch (error: any) {
    console.error("AI Summarizer Error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to summarize note" });
  }
});

// 3. AI Flashcard Generator
app.post("/api/ai/flashcards", async (req, res) => {
  try {
    const { topic, subject, count = 5 } = req.body;
    const ai = getAIClient();

    const prompt = `Generate ${count} high-quality flashcards for subject "${subject || 'General'}" on topic "${topic}".
Each card must have a clear, engaging front prompt/question and a concise, accurate back answer.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              front: { type: Type.STRING },
              back: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["front", "back"]
          }
        }
      }
    });

    const result = JSON.parse(response.text || "[]");
    res.json({ success: true, data: result });
  } catch (error: any) {
    console.error("AI Flashcard Error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to generate flashcards" });
  }
});

// 4. AI Performance Analysis & Recommendations
app.post("/api/ai/analyze-performance", async (req, res) => {
  try {
    const { studyStats, subjects, completedTasks, missedTasks, focusMinutes } = req.body;
    const ai = getAIClient();

    const prompt = `As an AI Academic Performance Advisor, analyze the following study metrics:
Study Stats: ${JSON.stringify(studyStats || {})}
Subjects: ${JSON.stringify(subjects || [])}
Completed Tasks Count: ${completedTasks || 0}
Missed Tasks Count: ${missedTasks || 0}
Total Focus Time (minutes): ${focusMinutes || 0}

Evaluate performance, calculate a productivity score (0-100), identify strong and weak subjects, spot study patterns, and give 3-5 specific actionable recommendations to boost grades and reduce procrastination.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productivityScore: { type: Type.INTEGER },
            performanceSummary: { type: Type.STRING },
            strongSubjects: { type: Type.ARRAY, items: { type: Type.STRING } },
            weakSubjects: { type: Type.ARRAY, items: { type: Type.STRING } },
            peakProductivityWindow: { type: Type.STRING, description: "e.g. 8:00 AM - 11:30 AM" },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  action: { type: Type.STRING },
                  impact: { type: Type.STRING }
                },
                required: ["title", "action", "impact"]
              }
            }
          },
          required: ["productivityScore", "performanceSummary", "strongSubjects", "weakSubjects", "recommendations"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json({ success: true, data: result });
  } catch (error: any) {
    console.error("AI Performance Analysis Error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to analyze performance" });
  }
});

// 5. AI Chat Tutor
app.post("/api/ai/chat-tutor", async (req, res) => {
  try {
    const { message, history, contextSubject } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, error: "Message is required." });
    }

    const ai = getAIClient();

    const systemInstruction = `You are "StudyBot", an encouraging, highly intelligent AI Academic Tutor for ${contextSubject || "all subjects"}.
You help students understand complex concepts, solve homework problems step-by-step, explain equations, generate quick practice quizzes, write study outlines, and provide motivational guidance.
Keep explanations clear, structured, and easy to digest using Markdown formatting. Use examples where helpful.`;

    // Convert history format if present
    const contents: any[] = [];
    if (Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ success: true, reply: response.text });
  } catch (error: any) {
    console.error("AI Chat Tutor Error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to respond from AI tutor" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Study Planner Server running on http://localhost:${PORT}`);
  });
}

startServer();
