import React from 'react';
import { usePlanner } from '../context/PlannerContext';
import {
  LayoutDashboard,
  Sparkles,
  Clock,
  Calendar,
  BookOpen,
  CheckSquare,
  GraduationCap,
  FileText,
  Zap,
  Flame,
  HardDrive,
  Settings,
  Bot,
  BarChart3,
  Shield,
  Crown
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: any;
  badge?: string | number;
  highlight?: boolean;
  category?: string;
}

export const Sidebar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    assignments,
    exams,
    studySessions,
    profile
  } = usePlanner();

  const pendingAssignments = assignments.filter(a => a.status !== 'Completed').length;
  const upcomingExams = exams.length;
  const todaySessions = studySessions.filter(s => s.day === 'Today' && !s.completed).length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai_planner', label: 'AI Study Planner', icon: Sparkles, highlight: true },
    { id: 'daily_planner', label: 'Daily Planner', icon: Clock, badge: todaySessions > 0 ? todaySessions : undefined },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'assignments', label: 'Assignments', icon: CheckSquare, badge: pendingAssignments > 0 ? pendingAssignments : undefined },
    { id: 'exams', label: 'Exam Manager', icon: GraduationCap, badge: upcomingExams > 0 ? upcomingExams : undefined },
    { id: 'notes', label: 'Notes & AI Summarizer', icon: FileText },
    { id: 'flashcards', label: 'Flashcards', icon: Zap },
    { id: 'pomodoro', label: 'Pomodoro Timer', icon: Clock },
    { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
    { id: 'gamification', label: 'Achievements', icon: Flame },
    { id: 'storage', label: 'File Storage', icon: HardDrive },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'admin', label: 'Admin Panel', icon: Shield }
  ];

  return (
    <aside className="w-64 flex-shrink-0 hidden md:flex flex-col bg-[#1E293B] border-r border-white/5 h-screen sticky top-0 transition-colors">
      {/* App Logo Header */}
      <div className="flex items-center space-x-3 px-6 h-16 border-b border-white/5">
        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
          <Sparkles className="w-5 h-5 text-amber-300" />
        </div>
        <div>
          <div className="text-base font-black tracking-tight text-white flex items-center space-x-1">
            <span>SmartStudy</span>
          </div>
          <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
            AI Academic Hub
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Main Navigation
        </div>

        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : item.highlight
                  ? 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? 'text-white'
                      : item.highlight
                      ? 'text-indigo-400 animate-pulse'
                      : 'text-slate-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-indigo-500/20 text-indigo-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Plan Card Upgrade Prompt */}
      <div className="p-4 m-3 rounded-2xl bg-[#0F172A] text-white border border-white/5 shadow-md">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold mb-1">
          <Crown className="w-4 h-4 text-amber-400" />
          <span>{profile.planType}</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-snug mb-3">
          Unlimited AI study planning, AI chat tutor & 5GB cloud storage active.
        </p>
        <button
          onClick={() => setActiveView('settings')}
          className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md shadow-indigo-500/20"
        >
          Manage Subscription
        </button>
      </div>
    </aside>
  );
};
