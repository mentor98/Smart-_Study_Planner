import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Assignment, Priority, AssignmentStatus } from '../types';
import {
  CheckSquare,
  Plus,
  Trash2,
  Edit2,
  Clock,
  Paperclip,
  Filter,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const AssignmentView: React.FC = () => {
  const { assignments, subjects, addAssignment, updateAssignment, deleteAssignment } = usePlanner();

  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    subjectId: '',
    description: '',
    deadline: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 16),
    priority: 'Medium' as Priority,
    estimatedHours: 3,
    completionPercentage: 0,
    status: 'Pending' as AssignmentStatus,
    attachmentName: ''
  });

  const filteredAssignments = assignments.filter(asg => {
    if (filterSubject !== 'all' && asg.subjectId !== filterSubject) return false;
    if (filterStatus !== 'all' && asg.status !== filterStatus) return false;
    return true;
  });

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      title: '',
      subjectId: subjects[0]?.id || '',
      description: '',
      deadline: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 16),
      priority: 'Medium',
      estimatedHours: 3,
      completionPercentage: 0,
      status: 'Pending',
      attachmentName: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (asg: Assignment) => {
    setEditingId(asg.id);
    setFormData({
      title: asg.title,
      subjectId: asg.subjectId,
      description: asg.description,
      deadline: asg.deadline.slice(0, 16),
      priority: asg.priority,
      estimatedHours: asg.estimatedHours,
      completionPercentage: asg.completionPercentage,
      status: asg.status,
      attachmentName: asg.attachmentName || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.subjectId) return;

    if (editingId) {
      updateAssignment(editingId, formData);
    } else {
      addAssignment(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Assignment Tracker</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track homework, research papers & project deadlines with AI prioritization.
          </p>
        </div>

        <button
          id="btn-add-assignment"
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Assignment</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 text-slate-500 font-semibold">
            <Filter className="w-4 h-4" />
            <span>Filter By:</span>
          </div>

          <select
            value={filterSubject}
            onChange={e => setFilterSubject(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Subjects</option>
            {subjects.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Late">Late</option>
          </select>
        </div>

        <div className="text-slate-500 font-medium">
          Showing {filteredAssignments.length} of {assignments.length} assignments
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-3">
        {filteredAssignments.map(asg => {
          const sub = subjects.find(s => s.id === asg.subjectId);
          const deadlineDate = new Date(asg.deadline);
          const daysLeft = Math.ceil((deadlineDate.getTime() - Date.now()) / (1000 * 3600 * 24));
          const isOverdue = daysLeft < 0 && asg.status !== 'Completed';

          return (
            <div
              key={asg.id}
              className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                asg.status === 'Completed'
                  ? 'border-slate-200 dark:border-slate-800 opacity-70'
                  : isOverdue
                  ? 'border-red-300 dark:border-red-900/60 bg-red-50/20 dark:bg-red-950/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-sm'
              }`}
            >
              <div className="flex items-start space-x-3.5 flex-1">
                <button
                  onClick={() =>
                    updateAssignment(asg.id, {
                      status: asg.status === 'Completed' ? 'In Progress' : 'Completed',
                      completionPercentage: asg.status === 'Completed' ? 50 : 100
                    })
                  }
                  className={`mt-1 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                    asg.status === 'Completed'
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-300 dark:border-slate-600 hover:border-blue-500'
                  }`}
                >
                  {asg.status === 'Completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{asg.title}</span>
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: sub?.color || '#3b82f6' }}
                      title={sub?.name}
                    />
                    <span className="text-[10px] font-semibold text-slate-500">{sub?.name}</span>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        asg.priority === 'High'
                          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          : asg.priority === 'Medium'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {asg.priority} Priority
                    </span>
                  </div>

                  {asg.description && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {asg.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Est: {asg.estimatedHours} hrs</span>
                    </span>

                    {asg.attachmentName && (
                      <span className="flex items-center space-x-1 text-blue-600 dark:text-blue-400">
                        <Paperclip className="w-3.5 h-3.5" />
                        <span>{asg.attachmentName}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Status & Actions Right */}
              <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <div
                    className={`text-xs font-bold ${
                      asg.status === 'Completed'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : isOverdue
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {asg.status === 'Completed'
                      ? 'Completed'
                      : isOverdue
                      ? `Late (${Math.abs(daysLeft)}d overdue)`
                      : `Due: ${deadlineDate.toLocaleDateString()} (${daysLeft}d left)`}
                  </div>

                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={asg.completionPercentage}
                      onChange={e => {
                        const val = parseInt(e.target.value);
                        updateAssignment(asg.id, {
                          completionPercentage: val,
                          status: val === 100 ? 'Completed' : val > 0 ? 'In Progress' : 'Pending'
                        });
                      }}
                      className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-[10px] font-bold text-slate-500">{asg.completionPercentage}%</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleOpenEdit(asg)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteAssignment(asg.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assignment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {editingId ? 'Edit Assignment' : 'Create Assignment'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assignment Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Graph Algorithms Homework Set 3"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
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
                    Deadline Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.deadline}
                    onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description / Instructions
                </label>
                <textarea
                  rows={3}
                  placeholder="Details, chapters to read, or specific questions..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={e => setFormData({ ...formData, priority: e.target.value as Priority })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Estimated Hours
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.estimatedHours}
                    onChange={e => setFormData({ ...formData, estimatedHours: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Attachment Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. HW_Spec.pdf"
                    value={formData.attachmentName}
                    onChange={e => setFormData({ ...formData, attachmentName: e.target.value })}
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
                  Save Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
