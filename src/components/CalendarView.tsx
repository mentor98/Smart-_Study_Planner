import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, CheckSquare, GraduationCap, Clock, RefreshCw } from 'lucide-react';

export const CalendarView: React.FC = () => {
  const { assignments, exams, studySessions, subjects } = usePlanner();

  const [viewMode, setViewMode] = useState<'Month' | 'Agenda'>('Month');
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date(2026, 7, 1)); // August 2026

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Calendar & Schedule</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Color-coded view of assignments, exams, study plans & external synced calendars.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Calendar Sync Status Pill */}
          <div className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Google & Apple Sync Active</span>
          </div>

          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            <button
              onClick={() => setViewMode('Month')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                viewMode === 'Month' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode('Agenda')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                viewMode === 'Agenda' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
              }`}
            >
              Agenda
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'Month' ? (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h2>

            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrevMonth}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days Header */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-400 uppercase py-2 border-b border-slate-100 dark:border-slate-800">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 md:gap-2">
            {/* Blank leading cells */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`blank_${i}`} className="h-20 md:h-24 p-1 rounded-xl bg-slate-50/40 dark:bg-slate-800/20" />
            ))}

            {/* Month Day Cells */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const dayNum = i + 1;
              const dateStr = `2026-08-${dayNum < 10 ? '0' + dayNum : dayNum}`;

              // Match assignments, exams, study sessions
              const dayAssignments = assignments.filter(a => a.deadline.startsWith(dateStr));
              const dayExams = exams.filter(e => e.date === dateStr);

              const isToday = dayNum === 5; // Current date August 5th, 2026

              return (
                <div
                  key={`day_${dayNum}`}
                  className={`h-20 md:h-24 p-1.5 rounded-xl border transition-all flex flex-col justify-between ${
                    isToday
                      ? 'bg-blue-50/50 dark:bg-blue-950/30 border-blue-500 dark:border-blue-500 font-bold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${isToday ? 'text-blue-600 dark:text-blue-400 font-black' : 'text-slate-700 dark:text-slate-300'}`}>
                      {dayNum}
                    </span>
                  </div>

                  <div className="space-y-1 overflow-hidden">
                    {dayExams.map(ex => (
                      <div
                        key={ex.id}
                        className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500 text-slate-950 truncate"
                        title={`Exam: ${ex.name}`}
                      >
                        ⚡ {ex.name}
                      </div>
                    ))}

                    {dayAssignments.map(asg => (
                      <div
                        key={asg.id}
                        className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 truncate"
                        title={`Assignment Due: ${asg.title}`}
                      >
                        📌 {asg.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Agenda View */
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Upcoming Academic Events (Agenda)</h2>

          <div className="space-y-3">
            {exams.map(ex => (
              <div key={ex.id} className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <GraduationCap className="w-5 h-5 text-amber-600" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{ex.name}</div>
                    <div className="text-[11px] text-slate-500">{ex.date} at {ex.time} • {ex.location}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500 text-slate-950 rounded">Exam</span>
              </div>
            ))}

            {assignments.map(asg => (
              <div key={asg.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <CheckSquare className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{asg.title}</div>
                    <div className="text-[11px] text-slate-500">Deadline: {new Date(asg.deadline).toLocaleString()}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 rounded">Assignment</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
