import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Subject,
  Assignment,
  Exam,
  StudySession,
  Note,
  Flashcard,
  FileItem,
  Achievement,
  RemindersConfig,
  PerformanceInsight
} from '../types';
import {
  initialProfile,
  initialSubjects,
  initialAssignments,
  initialExams,
  initialStudySessions,
  initialNotes,
  initialFlashcards,
  initialFiles,
  initialAchievements
} from '../data/initialData';

interface PlannerContextType {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  subjects: Subject[];
  addSubject: (sub: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, sub: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  assignments: Assignment[];
  addAssignment: (asg: Omit<Assignment, 'id' | 'createdAt'>) => void;
  updateAssignment: (id: string, asg: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;
  exams: Exam[];
  addExam: (ex: Omit<Exam, 'id'>) => void;
  updateExam: (id: string, ex: Partial<Exam>) => void;
  deleteExam: (id: string) => void;
  studySessions: StudySession[];
  setStudySessions: React.Dispatch<React.SetStateAction<StudySession[]>>;
  addStudySession: (ss: Omit<StudySession, 'id'>) => void;
  toggleSessionCompleted: (id: string) => void;
  deleteStudySession: (id: string) => void;
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  flashcards: Flashcard[];
  addFlashcards: (fcs: Array<Omit<Flashcard, 'id'>>) => void;
  updateFlashcard: (id: string, fc: Partial<Flashcard>) => void;
  deleteFlashcard: (id: string) => void;
  files: FileItem[];
  addFile: (file: Omit<FileItem, 'id' | 'uploadDate'>) => void;
  deleteFile: (id: string) => void;
  achievements: Achievement[];
  unlockAchievement: (id: string) => void;
  reminders: RemindersConfig;
  updateReminders: (rem: Partial<RemindersConfig>) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  isChatTutorOpen: boolean;
  setIsChatTutorOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  totalFocusMinutesToday: number;
  addFocusMinutes: (mins: number) => void;
  performanceInsight: PerformanceInsight | null;
  setPerformanceInsight: React.Dispatch<React.SetStateAction<PerformanceInsight | null>>;
  resetAllData: () => void;
}

const PlannerContext = createContext<PlannerContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'smart_study_planner_state_v1';

export const PlannerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_profile');
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_subjects');
    return saved ? JSON.parse(saved) : initialSubjects;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_assignments');
    return saved ? JSON.parse(saved) : initialAssignments;
  });

  const [exams, setExams] = useState<Exam[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_exams');
    return saved ? JSON.parse(saved) : initialExams;
  });

  const [studySessions, setStudySessions] = useState<StudySession[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_studySessions');
    return saved ? JSON.parse(saved) : initialStudySessions;
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_notes');
    return saved ? JSON.parse(saved) : initialNotes;
  });

  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_flashcards');
    return saved ? JSON.parse(saved) : initialFlashcards;
  });

  const [files, setFiles] = useState<FileItem[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_files');
    return saved ? JSON.parse(saved) : initialFiles;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY + '_achievements');
    return saved ? JSON.parse(saved) : initialAchievements;
  });

  const [reminders, setReminders] = useState<RemindersConfig>({
    assignments: true,
    exams: true,
    studyTime: true,
    breakTime: true,
    dailyGoal: true,
    emailNotifications: true,
    pushNotifications: true
  });

  const [activeView, setActiveView] = useState<string>('dashboard');
  const [isChatTutorOpen, setIsChatTutorOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [totalFocusMinutesToday, setTotalFocusMinutesToday] = useState<number>(75);
  const [performanceInsight, setPerformanceInsight] = useState<PerformanceInsight | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_exams', JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_studySessions', JSON.stringify(studySessions));
  }, [studySessions]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_files', JSON.stringify(files));
  }, [files]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY + '_achievements', JSON.stringify(achievements));
  }, [achievements]);

  // Handle theme class on root document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const addSubject = (sub: Omit<Subject, 'id'>) => {
    const newSub: Subject = { ...sub, id: 'sub_' + Date.now() };
    setSubjects(prev => [newSub, ...prev]);
  };

  const updateSubject = (id: string, sub: Partial<Subject>) => {
    setSubjects(prev => prev.map(s => (s.id === id ? { ...s, ...sub } : s)));
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  const addAssignment = (asg: Omit<Assignment, 'id' | 'createdAt'>) => {
    const newAsg: Assignment = {
      ...asg,
      id: 'asg_' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setAssignments(prev => [newAsg, ...prev]);
    addXP(50, 10);
  };

  const updateAssignment = (id: string, asg: Partial<Assignment>) => {
    setAssignments(prev => prev.map(a => (a.id === id ? { ...a, ...asg } : a)));
  };

  const deleteAssignment = (id: string) => {
    setAssignments(prev => prev.filter(a => a.id !== id));
  };

  const addExam = (ex: Omit<Exam, 'id'>) => {
    const newEx: Exam = { ...ex, id: 'ex_' + Date.now() };
    setExams(prev => [newEx, ...prev]);
  };

  const updateExam = (id: string, ex: Partial<Exam>) => {
    setExams(prev => prev.map(e => (e.id === id ? { ...e, ...ex } : e)));
  };

  const deleteExam = (id: string) => {
    setExams(prev => prev.filter(e => e.id !== id));
  };

  const addStudySession = (ss: Omit<StudySession, 'id'>) => {
    const newSs: StudySession = { ...ss, id: 'ss_' + Date.now() };
    setStudySessions(prev => [...prev, newSs]);
  };

  const toggleSessionCompleted = (id: string) => {
    setStudySessions(prev =>
      prev.map(s => {
        if (s.id === id) {
          const nextState = !s.completed;
          if (nextState) addXP(30, 5);
          return { ...s, completed: nextState };
        }
        return s;
      })
    );
  };

  const deleteStudySession = (id: string) => {
    setStudySessions(prev => prev.filter(s => s.id !== id));
  };

  const addNote = (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString().split('T')[0];
    const newNote: Note = {
      ...note,
      id: 'note_' + Date.now(),
      createdAt: now,
      updatedAt: now
    };
    setNotes(prev => [newNote, ...prev]);
    addXP(40, 5);
  };

  const updateNote = (id: string, note: Partial<Note>) => {
    const now = new Date().toISOString().split('T')[0];
    setNotes(prev => prev.map(n => (n.id === id ? { ...n, ...note, updatedAt: now } : n)));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const addFlashcards = (fcs: Array<Omit<Flashcard, 'id'>>) => {
    const formatted: Flashcard[] = fcs.map((fc, i) => ({
      ...fc,
      id: 'fc_' + (Date.now() + i)
    }));
    setFlashcards(prev => [...formatted, ...prev]);
    addXP(fcs.length * 15, fcs.length * 2);
  };

  const updateFlashcard = (id: string, fc: Partial<Flashcard>) => {
    setFlashcards(prev => prev.map(f => (f.id === id ? { ...f, ...fc } : f)));
  };

  const deleteFlashcard = (id: string) => {
    setFlashcards(prev => prev.filter(f => f.id !== id));
  };

  const addFile = (file: Omit<FileItem, 'id' | 'uploadDate'>) => {
    const newFile: FileItem = {
      ...file,
      id: 'file_' + Date.now(),
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setFiles(prev => [newFile, ...prev]);
  };

  const deleteFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const unlockAchievement = (id: string) => {
    setAchievements(prev =>
      prev.map(a => {
        if (a.id === id && !a.unlocked) {
          addXP(a.xpReward, a.coinReward);
          return { ...a, unlocked: true, unlockedAt: new Date().toISOString().split('T')[0] };
        }
        return a;
      })
    );
  };

  const addXP = (xpAmount: number, coinAmount: number) => {
    setProfile(prev => {
      const newXp = prev.xp + xpAmount;
      const newCoins = prev.coins + coinAmount;
      const newLevel = Math.floor(newXp / 500) + 1;
      return { ...prev, xp: newXp, coins: newCoins, levelRank: newLevel };
    });
  };

  const addFocusMinutes = (mins: number) => {
    setTotalFocusMinutesToday(prev => prev + mins);
    addXP(mins * 2, Math.floor(mins / 5));
  };

  const updateReminders = (rem: Partial<RemindersConfig>) => {
    setReminders(prev => ({ ...prev, ...rem }));
  };

  const resetAllData = () => {
    localStorage.clear();
    setProfile(initialProfile);
    setSubjects(initialSubjects);
    setAssignments(initialAssignments);
    setExams(initialExams);
    setStudySessions(initialStudySessions);
    setNotes(initialNotes);
    setFlashcards(initialFlashcards);
    setFiles(initialFiles);
    setAchievements(initialAchievements);
  };

  return (
    <PlannerContext.Provider
      value={{
        profile,
        setProfile,
        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        assignments,
        addAssignment,
        updateAssignment,
        deleteAssignment,
        exams,
        addExam,
        updateExam,
        deleteExam,
        studySessions,
        setStudySessions,
        addStudySession,
        toggleSessionCompleted,
        deleteStudySession,
        notes,
        addNote,
        updateNote,
        deleteNote,
        flashcards,
        addFlashcards,
        updateFlashcard,
        deleteFlashcard,
        files,
        addFile,
        deleteFile,
        achievements,
        unlockAchievement,
        reminders,
        updateReminders,
        activeView,
        setActiveView,
        isChatTutorOpen,
        setIsChatTutorOpen,
        isSearchOpen,
        setIsSearchOpen,
        theme,
        toggleTheme,
        totalFocusMinutesToday,
        addFocusMinutes,
        performanceInsight,
        setPerformanceInsight,
        resetAllData
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
};

export const usePlanner = () => {
  const context = useContext(PlannerContext);
  if (!context) {
    throw new Error('usePlanner must be used within a PlannerProvider');
  }
  return context;
};
