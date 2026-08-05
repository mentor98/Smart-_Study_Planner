import React from 'react';
import { PlannerProvider, usePlanner } from './context/PlannerContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';

import { DashboardView } from './components/DashboardView';
import { SubjectView } from './components/SubjectView';
import { AssignmentView } from './components/AssignmentView';
import { ExamView } from './components/ExamView';
import { AIPlannerView } from './components/AIPlannerView';
import { DailyPlannerView } from './components/DailyPlannerView';
import { CalendarView } from './components/CalendarView';
import { NotesView } from './components/NotesView';
import { FlashcardsView } from './components/FlashcardsView';
import { PomodoroView } from './components/PomodoroView';
import { AnalyticsView } from './components/AnalyticsView';
import { AIChatTutorView } from './components/AIChatTutorView';
import { GamificationView } from './components/GamificationView';
import { SettingsView } from './components/SettingsView';

const MainContent: React.FC = () => {
  const { activeView } = usePlanner();

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'subjects':
        return <SubjectView />;
      case 'assignments':
        return <AssignmentView />;
      case 'exams':
        return <ExamView />;
      case 'ai-planner':
        return <AIPlannerView />;
      case 'daily':
        return <DailyPlannerView />;
      case 'calendar':
        return <CalendarView />;
      case 'notes':
        return <NotesView />;
      case 'flashcards':
        return <FlashcardsView />;
      case 'pomodoro':
        return <PomodoroView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'chat-tutor':
        return <AIChatTutorView />;
      case 'gamification':
        return <GamificationView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <PlannerProvider>
      <MainContent />
    </PlannerProvider>
  );
}
