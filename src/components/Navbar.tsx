import React from 'react';
import { usePlanner } from '../context/PlannerContext';
import {
  Search,
  Sparkles,
  Flame,
  Zap,
  Coins,
  Sun,
  Moon,
  Bell,
  User,
  LayoutDashboard,
  Calendar,
  BookOpen,
  CheckSquare,
  FileText,
  Clock,
  GraduationCap
} from 'lucide-react';

const viewTitles: Record<string, { title: string; subtitle: string; icon: any }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Welcome back! Here is your academic overview today.', icon: LayoutDashboard },
  ai_planner: { title: 'AI Study Planner', subtitle: 'Personalized study schedule generated automatically.', icon: Sparkles },
  daily_planner: { title: 'Daily Planner', subtitle: 'Organize today’s timetable, classes & reminders.', icon: Clock },
  calendar: { title: 'Calendar & Schedule', subtitle: 'View upcoming deadlines, exams & study events.', icon: Calendar },
  subjects: { title: 'Subject Management', subtitle: 'Track courses, credits, teachers & weak topics.', icon: BookOpen },
  assignments: { title: 'Assignment Tracker', subtitle: 'Never miss a deadline with automated prioritization.', icon: CheckSquare },
  exams: { title: 'Exam Manager', subtitle: 'Countdown timers, preparation progress & topics.', icon: GraduationCap },
  notes: { title: 'Notes & AI Summarizer', subtitle: 'Rich text notes with AI concept extraction.', icon: FileText },
  flashcards: { title: 'Flashcards & Spaced Repetition', subtitle: 'Master key concepts with AI-generated decks.', icon: Zap },
  pomodoro: { title: 'Pomodoro Timer & Focus Mode', subtitle: 'Boost concentration with ambient noise & timers.', icon: Clock },
  analytics: { title: 'Progress Analytics & AI Insights', subtitle: 'Data-driven study statistics and recommendations.', icon: Zap },
  gamification: { title: 'Gamification & Achievements', subtitle: 'Earn XP, unlock badges and maintain your streak.', icon: Flame },
  storage: { title: 'File Storage & Resources', subtitle: 'Organize PDFs, slides & study materials.', icon: BookOpen },
  settings: { title: 'Settings & Account', subtitle: 'Customize preferences, notifications & subscription.', icon: User },
  admin: { title: 'Admin Control Center', subtitle: 'System stats, user management & AI token usage.', icon: User }
};

export const Navbar: React.FC = () => {
  const {
    profile,
    activeView,
    setIsSearchOpen,
    setIsChatTutorOpen,
    theme,
    toggleTheme
  } = usePlanner();

  const currentViewInfo = viewTitles[activeView] || {
    title: 'Smart Study Planner',
    subtitle: 'AI-Powered Academic Platform',
    icon: Sparkles
  };

  const ViewIcon = currentViewInfo.icon;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-[#1E293B]/90 backdrop-blur-md border-b border-white/5 text-white transition-colors">
      {/* Title & View Label */}
      <div className="flex items-center space-x-3">
        <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
          <ViewIcon className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-base md:text-lg font-bold text-white leading-tight">
            {currentViewInfo.title}
          </h1>
          <p className="hidden sm:block text-xs text-slate-400">
            {currentViewInfo.subtitle}
          </p>
        </div>
      </div>

      {/* Center/Right Action Controls */}
      <div className="flex items-center space-x-2 md:space-x-3">
        {/* Global Search Button */}
        <button
          id="btn-global-search"
          onClick={() => setIsSearchOpen(true)}
          className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#0F172A] text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-medium transition-colors border border-white/5"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden md:inline">Search...</span>
          <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-slate-800 text-slate-400 rounded-md border border-white/5">
            Ctrl+K
          </kbd>
        </button>

        {/* AI Tutor Quick Access Button */}
        <button
          id="btn-ai-tutor-trigger"
          onClick={() => setIsChatTutorOpen(true)}
          className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-500/20 transition-all transform active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">AI Tutor</span>
        </button>

        {/* Gamification Stats Pills */}
        <div className="hidden lg:flex items-center space-x-2.5 px-3 py-1.5 rounded-xl bg-[#0F172A] border border-white/5 text-xs text-slate-300 font-medium">
          <span className="flex items-center space-x-1" title="Daily Streak">
            <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
            <span>{profile.streakDays}d</span>
          </span>
          <span className="text-slate-700">|</span>
          <span className="flex items-center space-x-1" title="XP Points">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{profile.xp} XP</span>
          </span>
          <span className="text-slate-700">|</span>
          <span className="flex items-center space-x-1" title="Coins">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span>{profile.coins}</span>
          </span>
        </div>

        {/* Theme Toggle */}
        <button
          id="btn-theme-toggle"
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title={`Switch Theme`}
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            id="btn-notifications"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 ring-2 ring-[#1E293B]" />
          </button>
        </div>

        {/* Profile Avatar */}
        <div className="flex items-center space-x-2 pl-2 border-l border-white/5">
          <img
            src={profile.profilePicture}
            alt={profile.fullName}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/40"
          />
          <div className="hidden xl:block text-left">
            <div className="text-xs font-bold text-slate-200 leading-none">
              {profile.fullName}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              Lvl {profile.levelRank} Student
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
