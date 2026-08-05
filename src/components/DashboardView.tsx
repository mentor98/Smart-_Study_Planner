import React from 'react';
import { usePlanner } from '../context/PlannerContext';
import {
  Sparkles,
  Clock,
  CheckCircle2,
  Calendar as CalendarIcon,
  Flame,
  Plus,
  Play,
  FileText,
  Zap,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Award,
  BookOpen
} from 'lucide-react';

const quotes = [
  { text: "Consistency is what transforms average into excellence.", author: "Academic Motto" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
  { text: "Smart study planners don't just work harder; they study wiser.", author: "AI Study Coach" }
];

export const DashboardView: React.FC = () => {
  const {
    profile,
    subjects,
    assignments,
    exams,
    studySessions,
    toggleSessionCompleted,
    notes,
    totalFocusMinutesToday,
    setActiveView,
    setIsChatTutorOpen
  } = usePlanner();

  const todaySessions = studySessions.filter(s => s.day === 'Today');
  const completedTodayCount = todaySessions.filter(s => s.completed).length;
  const totalTodayCount = todaySessions.length;
  const progressPercent = totalTodayCount > 0 ? Math.round((completedTodayCount / totalTodayCount) * 100) : 0;

  const pendingAssignments = assignments
    .filter(a => a.status !== 'Completed')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  const upcomingExams = exams
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="space-y-6 max-w-7xl mx-auto text-white">
      {/* Bento Header */}
      <div className="bg-[#1E293B] rounded-3xl border border-white/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-xs font-bold text-indigo-400">
            <Flame className="w-3.5 h-3.5 fill-indigo-400" />
            <span>{profile.streakDays} Day Study Streak Active!</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
            Welcome back, {profile.fullName.split(' ')[0]}
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed italic">
            "{quote.text}" — <span className="font-semibold text-slate-300">{quote.author}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            id="dash-btn-ai-plan"
            onClick={() => setActiveView('ai_planner')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-all flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>+ Quick AI Plan</span>
          </button>
          <button
            id="dash-btn-start-focus"
            onClick={() => setActiveView('pomodoro')}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-white/5 transition-all flex items-center space-x-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Start Pomodoro</span>
          </button>
        </div>
      </div>

      {/* Bento Top Grid Row: AI Plan (col-span-4), Productivity (col-span-5), Pomodoro (col-span-3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's AI Plan (Col 4) */}
        <div className="lg:col-span-4 bg-[#1E293B] rounded-3xl border border-white/5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-lg text-white">Today's AI Plan</h2>
              <span className="text-[10px] uppercase tracking-wider bg-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-md font-bold">
                Optimized
              </span>
            </div>

            {todaySessions.length === 0 ? (
              <div className="p-6 text-center rounded-2xl bg-[#0F172A]/50 border border-dashed border-slate-700 py-8">
                <p className="text-xs text-slate-400 mb-3">No study sessions generated for today yet.</p>
                <button
                  onClick={() => setActiveView('ai_planner')}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-500/20"
                >
                  Generate AI Study Schedule
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {todaySessions.map((session, idx) => {
                  const sub = subjects.find(s => s.id === session.subjectId);
                  const borderColors = ['border-indigo-500', 'border-orange-500', 'border-emerald-500', 'border-sky-500'];
                  const borderColor = borderColors[idx % borderColors.length];

                  return (
                    <div
                      key={session.id}
                      className={`p-4 bg-[#0F172A]/60 rounded-2xl border-l-4 ${borderColor} relative transition-all hover:bg-[#0F172A]/90`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <div className="text-[10px] text-slate-400 font-mono">{session.timeSlot}</div>
                        <button
                          onClick={() => toggleSessionCompleted(session.id)}
                          className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] ${
                            session.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-600'
                          }`}
                        >
                          {session.completed && <CheckCircle2 className="w-3 h-3" />}
                        </button>
                      </div>
                      <h3 className="font-semibold text-sm text-white">{sub?.name || session.subjectId}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{session.topic}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <button
            onClick={() => setActiveView('daily_planner')}
            className="mt-6 text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center justify-between w-full pt-4 border-t border-white/5"
          >
            <span>View Full Timetable</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Productivity Score Card (Col 5) */}
        <div className="lg:col-span-5 bg-[#1E293B] rounded-3xl border border-white/5 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-slate-400 text-sm font-medium mb-1">Productivity Score</h2>
            <div className="text-5xl font-black text-indigo-400 my-2">
              92<span className="text-lg text-slate-500 font-normal">/100</span>
            </div>
            
            <div className="mt-6 flex items-end gap-1.5 h-16">
              <div className="w-3 h-8 bg-indigo-500/20 rounded-full"></div>
              <div className="w-3 h-10 bg-indigo-500/40 rounded-full"></div>
              <div className="w-3 h-12 bg-indigo-500/60 rounded-full"></div>
              <div className="w-3 h-9 bg-indigo-500/40 rounded-full"></div>
              <div className="w-3 h-16 bg-indigo-500 rounded-full"></div>
              <div className="w-3 h-14 bg-indigo-400 rounded-full"></div>
              <div className="w-3 h-11 bg-indigo-500/60 rounded-full"></div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
            <div className="text-xs text-slate-400 font-mono">
              Daily Streak: <span className="text-orange-400 font-bold">{profile.streakDays} Days 🔥</span>
            </div>
            <button
              onClick={() => setActiveView('analytics')}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-semibold text-white border border-white/5 transition-all"
            >
              View Analytics
            </button>
          </div>
        </div>

        {/* Pomodoro Timer Card (Col 3) */}
        <div className="lg:col-span-3 bg-indigo-600 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between text-white shadow-xl">
          <div className="relative z-10">
            <h2 className="text-white/80 text-sm font-medium mb-1">Pomodoro Focus</h2>
            <div className="text-5xl font-black mb-6 tracking-tight">25:00</div>
          </div>
          <div className="relative z-10">
            <button
              onClick={() => setActiveView('pomodoro')}
              className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm shadow-xl hover:bg-slate-100 transition-all"
            >
              Start Session
            </button>
          </div>
          <Clock className="absolute -bottom-6 -right-6 w-36 h-36 text-white/10 pointer-events-none" />
        </div>
      </div>

      {/* Bento Bottom Grid Row: Performance Insights (Col 8), Exam & Notes (Col 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Performance Insights (Col 8) */}
        <div className="lg:col-span-8 bg-[#1E293B] rounded-3xl border border-white/5 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg text-white">AI Performance Insights</h2>
            <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-md text-[10px] font-bold uppercase tracking-wider">
              RELIABLE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0F172A]/60 p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
              <p className="text-xs italic text-slate-300 leading-relaxed mb-4">
                "You perform best between 9 AM and 12 PM. We've shifted your hard subjects like Organic Chemistry to this peak focus window."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">Focus Efficiency Up 14%</span>
                  <span className="text-[10px] text-slate-400">Based on past 7 days logs</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-300">Organic Chem Prep</span>
                  <span className="text-orange-400 font-bold">68%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-orange-500 h-full rounded-full w-[68%]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-300">Calculus II Prep</span>
                  <span className="text-emerald-400 font-bold">92%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full w-[92%]" />
                </div>
              </div>

              <div
                onClick={() => setIsChatTutorOpen(true)}
                className="text-xs text-indigo-400 hover:text-indigo-300 mt-4 leading-snug cursor-pointer font-semibold flex items-center space-x-1"
              >
                <span>Generate Quiz for weak topics →</span>
              </div>
            </div>
          </div>
        </div>

        {/* Exam Countdown & Quick Notes Bento Card (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#1E293B] rounded-3xl border border-white/5 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-base text-white">Exam Countdown</h2>
              <button
                onClick={() => setActiveView('exams')}
                className="text-xs text-indigo-400 hover:underline font-semibold"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              {upcomingExams.map(ex => {
                const sub = subjects.find(s => s.id === ex.subjectId);
                const examDate = new Date(ex.date);
                const daysUntil = Math.ceil((examDate.getTime() - Date.now()) / (1000 * 3600 * 24));

                return (
                  <div
                    key={ex.id}
                    className="p-3.5 rounded-2xl bg-[#0F172A]/60 border border-white/5"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">{ex.name}</span>
                      <span className="px-2 py-0.5 text-[10px] font-black bg-amber-500/20 text-amber-300 rounded-md">
                        {daysUntil} Days
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {sub?.name} • {ex.time}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#1E293B] rounded-3xl border border-white/5 p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-base text-white">Recent Notes</h2>
              <button
                onClick={() => setActiveView('notes')}
                className="text-xs text-indigo-400 hover:underline font-semibold"
              >
                All Notes
              </button>
            </div>
            <div className="space-y-2">
              {notes.slice(0, 2).map(n => (
                <div
                  key={n.id}
                  onClick={() => setActiveView('notes')}
                  className="p-3 rounded-2xl bg-[#0F172A]/60 hover:bg-[#0F172A] transition-colors cursor-pointer border border-white/5"
                >
                  <div className="text-xs font-bold text-white line-clamp-1">{n.title}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{n.folder} • {n.updatedAt}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
