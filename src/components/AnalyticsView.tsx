import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { requestAIPerformanceAnalysis } from '../services/aiService';
import { PerformanceInsight } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid
} from 'recharts';
import { Sparkles, TrendingUp, Award, Brain, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';

const weeklyData = [
  { day: 'Mon', hours: 4.5, focusScore: 85 },
  { day: 'Tue', hours: 5.2, focusScore: 90 },
  { day: 'Wed', hours: 3.8, focusScore: 78 },
  { day: 'Thu', hours: 6.0, focusScore: 94 },
  { day: 'Fri', hours: 4.0, focusScore: 82 },
  { day: 'Sat', hours: 2.5, focusScore: 70 },
  { day: 'Sun', hours: 5.0, focusScore: 88 }
];

const subjectBreakdownData = [
  { name: 'Computer Science', value: 12, color: '#3b82f6' },
  { name: 'Mathematics', value: 9, color: '#8b5cf6' },
  { name: 'Physics', value: 6, color: '#06b6d4' },
  { name: 'Chemistry', value: 4, color: '#10b981' }
];

export const AnalyticsView: React.FC = () => {
  const {
    subjects,
    assignments,
    exams,
    studySessions,
    totalFocusMinutesToday,
    performanceInsight,
    setPerformanceInsight
  } = usePlanner();

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const completedAssignmentsCount = assignments.filter(a => a.status === 'Completed').length;
  const missedAssignmentsCount = assignments.filter(a => a.status === 'Late').length;

  const handleRunAIAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await requestAIPerformanceAnalysis({
        studyStats: weeklyData,
        subjects,
        completedTasks: completedAssignmentsCount,
        missedTasks: missedAssignmentsCount,
        focusMinutes: totalFocusMinutesToday + 300 // simulated week focus time
      });
      setPerformanceInsight(res);
    } catch (err: any) {
      console.error(err);
      alert('Failed to analyze performance: ' + err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Progress Analytics & AI Insights</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Data-driven study hours charts, subject distribution & AI grade optimization recommendations.
          </p>
        </div>

        <button
          id="btn-run-ai-analytics"
          onClick={handleRunAIAnalysis}
          disabled={isAnalyzing}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2 disabled:opacity-50"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
              <span>Analyzing Academic Data...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Run AI Performance Advisor</span>
            </>
          )}
        </button>
      </div>

      {/* AI Performance Insights Callout if generated */}
      {performanceInsight && (
        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 text-white shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
              <Brain className="w-5 h-5" />
              <span>AI Performance Advisor Assessment</span>
            </div>
            <div className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs">
              Productivity Score: {performanceInsight.productivityScore} / 100
            </div>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed">
            {performanceInsight.performanceSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 text-xs">
              <span className="font-bold text-emerald-300">Strong Subjects: </span>
              <span>{performanceInsight.strongSubjects.join(', ')}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 text-xs">
              <span className="font-bold text-amber-300">Peak Focus Window: </span>
              <span>{performanceInsight.peakProductivityWindow}</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">Actionable Recommendations:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {performanceInsight.recommendations.map((rec, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/10 border border-white/10 text-xs space-y-1">
                  <div className="font-bold text-white">{rec.title}</div>
                  <div className="text-slate-300">{rec.action}</div>
                  <div className="text-[10px] text-amber-300 font-semibold mt-1">Impact: {rec.impact}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Visual Recharts Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Study Hours Bar Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Weekly Study Hours</h3>
            <span className="text-xs text-slate-400 font-medium">Avg 4.4 hrs / day</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '12px', fontSize: '11px' }}
                />
                <Bar dataKey="hours" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject Breakdown Pie Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Subject Time Distribution</h3>
            <span className="text-xs text-slate-400 font-medium">31 Hours Total</span>
          </div>

          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectBreakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {subjectBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '12px', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            {subjectBreakdownData.map(item => (
              <div key={item.name} className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-700 dark:text-slate-300">{item.name} ({item.value}h)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
