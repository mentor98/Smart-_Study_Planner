import { Subject, Assignment, Exam, StudySession, Note, PerformanceInsight } from '../types';

export async function requestAISchedule(payload: {
  subjects: Subject[];
  assignments: Assignment[];
  exams: Exam[];
  preferences?: { preferredHours?: string; maxHoursPerDay?: number; breakMinutes?: number };
  missedSessions?: StudySession[];
}) {
  const res = await fetch('/api/ai/plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to generate AI schedule.');
  }
  return json.data as {
    summary: string;
    sessions: Array<{
      id?: string;
      day: string;
      timeSlot: string;
      subject: string;
      topic: string;
      type: any;
      durationMinutes: number;
      priority: any;
      isBreak?: boolean;
      notes?: string;
    }>;
    recommendations: string[];
  };
}

export async function requestAINoteSummary(noteContent: string, subjectName: string) {
  const res = await fetch('/api/ai/summarize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ noteContent, subject: subjectName }),
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to summarize note with AI.');
  }
  return json.data as {
    summary: string;
    keyConcepts: string[];
    formulas?: string[];
    keyTerms?: Array<{ term: string; definition: string }>;
    simplifiedExplanation: string;
    suggestedFlashcards: Array<{ front: string; back: string; category?: string }>;
    quizQuestions: Array<{
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }>;
  };
}

export async function requestAIFlashcards(topic: string, subjectName: string, count = 5) {
  const res = await fetch('/api/ai/flashcards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, subject: subjectName, count }),
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to generate flashcards with AI.');
  }
  return json.data as Array<{ front: string; back: string; category?: string }>;
}

export async function requestAIPerformanceAnalysis(payload: {
  studyStats: any;
  subjects: Subject[];
  completedTasks: number;
  missedTasks: number;
  focusMinutes: number;
}) {
  const res = await fetch('/api/ai/analyze-performance', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to generate performance insights.');
  }
  return json.data as PerformanceInsight;
}

export async function requestAIChatTutorReply(message: string, history: Array<{ role: 'user' | 'model'; text: string }>, contextSubject?: string) {
  const res = await fetch('/api/ai/chat-tutor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history, contextSubject }),
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to receive AI tutor response.');
  }
  return json.reply as string;
}
