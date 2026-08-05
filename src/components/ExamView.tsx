import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Exam, ExamDifficulty } from '../types';
import {
  GraduationCap,
  Plus,
  Trash2,
  Edit2,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const ExamView: React.FC = () => {
  const { exams, subjects, addExam, updateExam, deleteExam } = usePlanner();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    subjectId: '',
    date: new Date(Date.now() + 86400000 * 10).toISOString().slice(0, 10),
    time: '09:00 AM',
    location: 'Main Exam Hall',
    difficulty: 'Hard' as ExamDifficulty,
    topicsText: 'Dynamic Programming, Graph Theory, Trees',
    studyHoursNeeded: 10,
    hoursCompleted: 4,
    preparationProgress: 40
  });

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      name: '',
      subjectId: subjects[0]?.id || '',
      date: new Date(Date.now() + 86400000 * 10).toISOString().slice(0, 10),
      time: '09:00 AM',
      location: 'Main Exam Hall',
      difficulty: 'Hard',
      topicsText: 'Topic 1, Topic 2, Topic 3',
      studyHoursNeeded: 10,
      hoursCompleted: 4,
      preparationProgress: 40
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (ex: Exam) => {
    setEditingId(ex.id);
    setFormData({
      name: ex.name,
      subjectId: ex.subjectId,
      date: ex.date,
      time: ex.time,
      location: ex.location,
      difficulty: ex.difficulty,
      topicsText: ex.topics.join(', '),
      studyHoursNeeded: ex.studyHoursNeeded,
      hoursCompleted: ex.hoursCompleted,
      preparationProgress: ex.preparationProgress
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.subjectId) return;

    const topics = formData.topicsText
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const payload = {
      name: formData.name,
      subjectId: formData.subjectId,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      difficulty: formData.difficulty,
      topics,
      studyHoursNeeded: formData.studyHoursNeeded,
      hoursCompleted: formData.hoursCompleted,
      preparationProgress: formData.preparationProgress
    };

    if (editingId) {
      updateExam(editingId, payload);
    } else {
      addExam(payload);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Exam Manager</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track exam dates, difficulty levels, target study hours & topic readiness.
          </p>
        </div>

        <button
          id="btn-add-exam"
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Upcoming Exam</span>
        </button>
      </div>

      {/* Grid of Exams */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map(ex => {
          const sub = subjects.find(s => s.id === ex.subjectId);
          const examDate = new Date(ex.date);
          const daysLeft = Math.ceil((examDate.getTime() - Date.now()) / (1000 * 3600 * 24));

          return (
            <div
              key={ex.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded text-white"
                    style={{ backgroundColor: sub?.color || '#3b82f6' }}
                  >
                    {sub?.name}
                  </span>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleOpenEdit(ex)}
                      className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteExam(ex.id)}
                      className="p-1 rounded text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                  {ex.name}
                </h3>

                {/* Countdown pill */}
                <div className="my-3 p-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-300 text-xs font-bold">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    <span>{ex.date} ({ex.time})</span>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-black bg-amber-500 text-slate-950 rounded-lg">
                    {daysLeft <= 0 ? 'Today' : `${daysLeft} Days`}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{ex.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{ex.hoursCompleted} / {ex.studyHoursNeeded} study hours completed</span>
                  </div>
                </div>

                {/* Topics list */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Exam Topics</div>
                  <div className="flex flex-wrap gap-1.5">
                    {ex.topics.map((topic, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                  <span>Readiness Progress</span>
                  <span>{ex.preparationProgress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={ex.preparationProgress}
                  onChange={e =>
                    updateExam(ex.id, { preparationProgress: parseInt(e.target.value) })
                  }
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Exam Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {editingId ? 'Edit Exam' : 'Add Upcoming Exam'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Exam Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CS 201 Midterm Examination"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subject *
                  </label>
                  <select
                    required
                    value={formData.subjectId}
                    onChange={e => setFormData({ ...formData, subjectId: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Exam Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Exam Time
                  </label>
                  <input
                    type="text"
                    placeholder="10:00 AM"
                    value={formData.time}
                    onChange={e => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Location / Room
                  </label>
                  <input
                    type="text"
                    placeholder="Turing Hall Rm 402"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Topics Covered (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Graphs, Dynamic Programming, Heap"
                  value={formData.topicsText}
                  onChange={e => setFormData({ ...formData, topicsText: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Hours Needed
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.studyHoursNeeded}
                    onChange={e => setFormData({ ...formData, studyHoursNeeded: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Initial Progress %
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.preparationProgress}
                    onChange={e => setFormData({ ...formData, preparationProgress: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  Save Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
