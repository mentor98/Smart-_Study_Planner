import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { User, Moon, Sun, Save, Download, Trash2, CheckCircle2 } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { profile, updateProfile } = usePlanner();

  const [formData, setFormData] = useState({
    name: profile.name,
    academicLevel: profile.academicLevel,
    institutionName: profile.institutionName,
    major: profile.major,
    preferredStudyHours: profile.preferredStudyHours,
    maxStudyHoursPerDay: profile.maxStudyHoursPerDay,
    breakDurationMinutes: profile.breakDurationMinutes
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleExportData = () => {
    const dataStr = localStorage.getItem('smart_study_planner_state_v1');
    if (!dataStr) return;
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smart_study_planner_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings & Student Profile</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Manage your academic preferences, AI scheduling constraints & local data exports.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        {savedSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Profile and AI preferences saved successfully!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Student Identity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Academic Level
              </label>
              <select
                value={formData.academicLevel}
                onChange={e => setFormData({ ...formData, academicLevel: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="Undergraduate Senior">Undergraduate Senior</option>
                <option value="Undergraduate Junior">Undergraduate Junior</option>
                <option value="Undergraduate Sophomore">Undergraduate Sophomore</option>
                <option value="Undergraduate Freshman">Undergraduate Freshman</option>
                <option value="Graduate Student">Graduate Student</option>
                <option value="High School">High School</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                University / Institution
              </label>
              <input
                type="text"
                value={formData.institutionName}
                onChange={e => setFormData({ ...formData, institutionName: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Major / Field of Study
              </label>
              <input
                type="text"
                value={formData.major}
                onChange={e => setFormData({ ...formData, major: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <h2 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 pt-4">
            AI Study Planner Parameters
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Preferred Study Window
              </label>
              <input
                type="text"
                value={formData.preferredStudyHours}
                onChange={e => setFormData({ ...formData, preferredStudyHours: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Max Daily Hours
              </label>
              <input
                type="number"
                min="1"
                max="14"
                value={formData.maxStudyHoursPerDay}
                onChange={e => setFormData({ ...formData, maxStudyHoursPerDay: parseInt(e.target.value) || 6 })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Break Duration (mins)
              </label>
              <input
                type="number"
                min="5"
                max="60"
                value={formData.breakDurationMinutes}
                onChange={e => setFormData({ ...formData, breakDurationMinutes: parseInt(e.target.value) || 15 })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Preferences</span>
            </button>
          </div>
        </form>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Data Management & Backup</h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleExportData}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export Planner Data (JSON)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
