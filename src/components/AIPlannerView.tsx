import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { requestAISchedule } from '../services/aiService';
import { StudySession, Priority } from '../types';
import {
  Sparkles,
  Clock,
  Calendar,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  Plus,
  Trash2,
  ListOrdered
} from 'lucide-react';

export const AIPlannerView: React.FC = () => {
  const {
    subjects,
    assignments,
    exams,
    studySessions,
    setStudySessions,
    toggleSessionCompleted,
    deleteStudySession,
    profile
  } = usePlanner();

  const [isLoading, setIsLoading] = useState(false);
  const [strategySummary, setStrategySummary] = useState<string>('');
  const [aiRecommendations, setAiRecommendations] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [preferences, setPreferences] = useState({
    preferredHours: profile.preferredStudyHours || '08:00 AM - 09:00 PM',
    maxHoursPerDay: profile.maxStudyHoursPerDay || 6,
    breakMinutes: profile.breakDurationMinutes || 15
  });

  const handleGenerateSchedule = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const missed = studySessions.filter(s => !s.completed);

      const response = await requestAISchedule({
        subjects,
        assignments,
        exams,
        preferences,
        missedSessions: missed.length > 0 ? missed : undefined
      });

      setStrategySummary(response.summary);
      setAiRecommendations(response.recommendations || []);

      // Convert AI response sessions to full StudySession objects
      const newSessions: StudySession[] = response.sessions.map((s, index) => {
        // find subject match by name or fallback
        const matchedSub = subjects.find(sub =>
          sub.name.toLowerCase().includes(s.subject.toLowerCase()) ||
          s.subject.toLowerCase().includes(sub.name.toLowerCase())
        );

        return {
          id: 'ss_ai_' + Date.now() + '_' + index,
          day: s.day || 'Today',
          timeSlot: s.timeSlot,
          subjectId: matchedSub ? matchedSub.id : (subjects[0]?.id || 'sub_gen'),
          topic: s.topic,
          type: s.type || 'Deep Study',
          durationMinutes: s.durationMinutes || 60,
          priority: (s.priority as Priority) || 'Medium',
          completed: false,
          isBreak: s.isBreak || false,
          notes: s.notes
        };
      });

      setStudySessions(newSessions);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Failed to generate AI study schedule. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto text-white">
      {/* Top Hero Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-[#1E293B] border border-white/5 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Core AI Engine</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
            AI Automated Timetable & Planner
          </h1>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
            Our Gemini AI analyzes your active assignments, upcoming exams, weak subjects, and sleep schedule to generate an optimal, stress-free daily study plan.
          </p>
        </div>

        <button
          id="btn-run-ai-planner"
          onClick={handleGenerateSchedule}
          disabled={isLoading}
          className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center space-x-2.5 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
              <span>Optimizing Schedule...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Generate Smart Schedule</span>
            </>
          )}
        </button>
      </div>

      {/* Constraints & Preferences Bar */}
      <div className="p-5 rounded-3xl bg-[#1E293B] border border-white/5 shadow-md grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">
            Preferred Study Window
          </label>
          <input
            type="text"
            value={preferences.preferredHours}
            onChange={e => setPreferences({ ...preferences, preferredHours: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-white/5 bg-[#0F172A] text-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">
            Max Study Hours / Day
          </label>
          <input
            type="number"
            min="1"
            max="12"
            value={preferences.maxHoursPerDay}
            onChange={e => setPreferences({ ...preferences, maxHoursPerDay: parseInt(e.target.value) || 5 })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-white/5 bg-[#0F172A] text-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">
            Break Duration (mins)
          </label>
          <input
            type="number"
            min="5"
            max="45"
            value={preferences.breakMinutes}
            onChange={e => setPreferences({ ...preferences, breakMinutes: parseInt(e.target.value) || 15 })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-white/5 bg-[#0F172A] text-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-950/40 border border-red-800 text-red-300 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* AI Strategy Insights Callout */}
      {strategySummary && (
        <div className="p-5 rounded-3xl bg-[#1E293B] border border-white/5 space-y-3">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI Schedule Strategy Summary</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {strategySummary}
          </p>

          {aiRecommendations.length > 0 && (
            <div className="pt-2 border-t border-white/5">
              <div className="text-[11px] font-bold text-indigo-400 mb-1.5 uppercase">
                Planner Recommendations:
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                {aiRecommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Generated Timetable Timeline */}
      <div className="p-6 rounded-3xl bg-[#1E293B] border border-white/5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center space-x-2">
            <ListOrdered className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white">Generated Study Timetable</h2>
          </div>
          <span className="text-xs text-slate-400">
            {studySessions.length} total sessions scheduled
          </span>
        </div>

        {studySessions.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs">
            No active study schedule. Click "Generate Smart Schedule" above to build your plan.
          </div>
        ) : (
          <div className="space-y-3">
            {studySessions.map(session => {
              const sub = subjects.find(s => s.id === session.subjectId);

              return (
                <div
                  key={session.id}
                  className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    session.completed
                      ? 'bg-[#0F172A]/30 border-white/5 opacity-60'
                      : 'bg-[#0F172A]/60 border-white/5 hover:border-indigo-500/50'
                  }`}
                >
                  <div className="flex items-start space-x-3.5">
                    <button
                      onClick={() => toggleSessionCompleted(session.id)}
                      className={`mt-1 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        session.completed
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-600 hover:border-indigo-500'
                      }`}
                    >
                      {session.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: sub?.color || '#6366f1' }}
                        />
                        <span className="text-sm font-bold text-white">
                          {sub?.name || 'General Study'}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-semibold bg-[#1E293B] text-slate-400 rounded-md border border-white/5">
                          {session.day}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded-md">
                          {session.type}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 font-medium mt-1">
                        {session.topic}
                      </p>

                      <div className="text-[11px] text-slate-400 mt-1 flex items-center space-x-3">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{session.timeSlot}</span>
                        </span>
                        <span>•</span>
                        <span>{session.durationMinutes} minutes</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => deleteStudySession(session.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-950/30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
