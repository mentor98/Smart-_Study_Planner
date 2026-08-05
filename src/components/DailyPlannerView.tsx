import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Clock, CheckCircle2, Plus, Calendar, Utensils, Dumbbell, BookOpen, AlertCircle } from 'lucide-react';

interface CustomTask {
  id: string;
  time: string;
  title: string;
  category: 'Class' | 'Study' | 'Assignment' | 'Meal' | 'Exercise' | 'Break';
  completed: boolean;
}

export const DailyPlannerView: React.FC = () => {
  const { studySessions, toggleSessionCompleted, assignments, subjects } = usePlanner();

  const todaySessions = studySessions.filter(s => s.day === 'Today');

  const [customTasks, setCustomTasks] = useState<CustomTask[]>([
    { id: 'ct_1', time: '07:30 AM', title: 'Morning Jog & Hydration', category: 'Exercise', completed: true },
    { id: 'ct_2', time: '08:00 AM', title: 'Healthy Breakfast', category: 'Meal', completed: true },
    { id: 'ct_3', time: '11:30 AM', title: 'CS 201 Algorithm Lecture', category: 'Class', completed: false },
    { id: 'ct_4', time: '12:30 PM', title: 'Lunch Break & Walk', category: 'Meal', completed: false }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('02:00 PM');
  const [newTaskCategory, setNewTaskCategory] = useState<CustomTask['category']>('Study');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    setCustomTasks(prev => [
      ...prev,
      { id: 'ct_' + Date.now(), time: newTaskTime, title: newTaskTitle, category: newTaskCategory, completed: false }
    ]);
    setNewTaskTitle('');
  };

  const categoryIcons: Record<string, any> = {
    Class: BookOpen,
    Study: Clock,
    Assignment: CheckCircle2,
    Meal: Utensils,
    Exercise: Dumbbell,
    Break: Clock
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Daily Planner & Timetable</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete hourly schedule for today including classes, study sessions, exercise, meals & breaks.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Hourly Activity Feed */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span>Today's Time-Block Activities</span>
            </h2>

            {/* Study Sessions from AI Planner */}
            <div className="space-y-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                AI Scheduled Study Sessions
              </div>
              {todaySessions.map(session => {
                const sub = subjects.find(s => s.id === session.subjectId);
                return (
                  <div
                    key={session.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                      session.completed
                        ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 opacity-60'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleSessionCompleted(session.id)}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                          session.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
                        }`}
                      >
                        {session.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </button>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {session.timeSlot}: {sub?.name} ({session.type})
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{session.topic}</div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Personal & Class Tasks */}
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 pt-2">
                Classes, Wellness & Personal Routines
              </div>
              {customTasks.map(task => {
                const Icon = categoryIcons[task.category] || Clock;
                return (
                  <div
                    key={task.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                      task.completed
                        ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 opacity-60'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() =>
                          setCustomTasks(prev =>
                            prev.map(t => (t.id === task.id ? { ...t, completed: !t.completed } : t))
                          )
                        }
                        className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                          task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
                        }`}
                      >
                        {task.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </button>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                          <span>{task.time}: {task.title}</span>
                          <span className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                            {task.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Quick Add Routine Task */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Add Routine / Event</h3>

            <form onSubmit={handleAddTask} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Time
                </label>
                <input
                  type="text"
                  placeholder="e.g. 02:00 PM"
                  value={newTaskTime}
                  onChange={e => setNewTaskTime(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Physics Lab Lecture"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={newTaskCategory}
                  onChange={e => setNewTaskCategory(e.target.value as CustomTask['category'])}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="Class">Class</option>
                  <option value="Study">Study Session</option>
                  <option value="Assignment">Assignment</option>
                  <option value="Meal">Meal</option>
                  <option value="Exercise">Exercise</option>
                  <option value="Break">Break</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Event to Timetable</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
