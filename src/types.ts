export type Priority = 'High' | 'Medium' | 'Low';
export type AssignmentStatus = 'Pending' | 'In Progress' | 'Completed' | 'Late';
export type ExamDifficulty = 'Easy' | 'Moderate' | 'Hard' | 'Extreme';
export type SessionType = 'Deep Study' | 'Revision' | 'Practice Questions' | 'Assignment Work' | 'Exam Prep' | 'Flashcards' | 'Break';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  school: string;
  department: string;
  level: string; // e.g. "Junior / Year 3"
  semester: string; // e.g. "Fall 2026"
  profilePicture: string;
  timeZone: string;
  preferredLanguage: string;
  preferredStudyHours: string; // e.g. "08:00 - 22:00"
  maxStudyHoursPerDay: number;
  breakDurationMinutes: number;
  sleepHours: string; // e.g. "23:00 - 07:00"
  weekendAvailability: boolean;
  xp: number;
  coins: number;
  levelRank: number;
  streakDays: number;
  planType: 'Free' | 'Premium Monthly' | 'Premium Yearly';
}

export interface Subject {
  id: string;
  name: string;
  code: string; // e.g., "CS101"
  color: string; // Tailwind color hex or class
  iconName: string;
  teacherName: string;
  semester: string;
  credits: number;
  priorityLevel: Priority;
  targetGrade?: string;
  weakTopicCount?: number;
}

export interface Assignment {
  id: string;
  title: string;
  subjectId: string;
  description: string;
  deadline: string; // ISO date string
  priority: Priority;
  estimatedHours: number;
  completionPercentage: number;
  status: AssignmentStatus;
  attachmentName?: string;
  attachmentUrl?: string;
  reminderDate?: string;
  createdAt: string;
}

export interface Exam {
  id: string;
  name: string;
  subjectId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  location: string;
  difficulty: ExamDifficulty;
  topics: string[];
  studyHoursNeeded: number;
  hoursCompleted: number;
  preparationProgress: number; // 0 - 100
}

export interface StudySession {
  id: string;
  day: string; // "Today", "Tomorrow", or YYYY-MM-DD
  timeSlot: string; // "09:00 AM - 10:30 AM"
  subjectId: string;
  topic: string;
  type: SessionType;
  durationMinutes: number;
  priority: Priority;
  completed: boolean;
  isBreak?: boolean;
  notes?: string;
}

export interface Note {
  id: string;
  title: string;
  subjectId: string;
  folder: string;
  content: string; // Markdown or plain text
  tags: string[];
  createdAt: string;
  updatedAt: string;
  aiSummary?: string;
  keyConcepts?: string[];
  formulas?: string[];
  simplifiedExplanation?: string;
}

export interface Flashcard {
  id: string;
  subjectId: string;
  deckName: string;
  front: string;
  back: string;
  category?: string;
  difficultyRating?: 'Easy' | 'Good' | 'Hard';
  lastReviewed?: string;
  nextReviewDate?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  userAnswer?: number;
}

export interface FileItem {
  id: string;
  name: string;
  subjectId: string;
  sizeBytes: number;
  type: 'PDF' | 'Word' | 'PowerPoint' | 'Excel' | 'Image' | 'Audio' | 'Video';
  uploadDate: string;
  url?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  xpReward: number;
  coinReward: number;
}

export interface RemindersConfig {
  assignments: boolean;
  exams: boolean;
  studyTime: boolean;
  breakTime: boolean;
  dailyGoal: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface PerformanceInsight {
  productivityScore: number;
  performanceSummary: string;
  strongSubjects: string[];
  weakSubjects: string[];
  peakProductivityWindow: string;
  recommendations: Array<{
    title: string;
    action: string;
    impact: string;
  }>;
}
