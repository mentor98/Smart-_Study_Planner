import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { requestAINoteSummary } from '../services/aiService';
import { Note } from '../types';
import {
  FileText,
  Plus,
  Trash2,
  Edit2,
  Sparkles,
  Folder,
  Tag,
  Search,
  BookOpen,
  Copy,
  Check,
  RefreshCw,
  HelpCircle,
  Brain
} from 'lucide-react';

export const NotesView: React.FC = () => {
  const { notes, subjects, addNote, updateNote, deleteNote, addFlashcards } = usePlanner();

  const [selectedNoteId, setSelectedNoteId] = useState<string>(notes[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState<string>('All');
  const [isSummarizing, setIsSummarizing] = useState(false);

  const [copied, setCopied] = useState(false);

  // Edit / Create Note Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    subjectId: subjects[0]?.id || '',
    folder: 'Lecture Notes',
    content: '',
    tagsText: 'lecture, algorithms'
  });

  const selectedNote = notes.find(n => n.id === selectedNoteId) || notes[0];

  const folders = Array.from(new Set(['All', ...notes.map(n => n.folder || 'General')]));

  const filteredNotes = notes.filter(n => {
    if (selectedFolder !== 'All' && n.folder !== selectedFolder) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    }
    return true;
  });

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      subjectId: subjects[0]?.id || '',
      folder: 'Lecture Notes',
      content: `# New Lecture Note\n\nWrite your detailed notes here...`,
      tagsText: 'study, notes'
    });
    setIsModalOpen(true);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;
    const tags = formData.tagsText.split(',').map(t => t.trim()).filter(Boolean);
    addNote({
      title: formData.title,
      subjectId: formData.subjectId,
      folder: formData.folder,
      content: formData.content,
      tags
    });
    setIsModalOpen(false);
  };

  const handleAISummarize = async () => {
    if (!selectedNote) return;
    setIsSummarizing(true);
    try {
      const sub = subjects.find(s => s.id === selectedNote.subjectId);
      const res = await requestAINoteSummary(selectedNote.content, sub?.name || 'General');

      updateNote(selectedNote.id, {
        aiSummary: res.summary,
        keyConcepts: res.keyConcepts,
        formulas: res.formulas,
        simplifiedExplanation: res.simplifiedExplanation
      });

      // Automatically add suggested flashcards if available
      if (res.suggestedFlashcards && res.suggestedFlashcards.length > 0) {
        addFlashcards(
          res.suggestedFlashcards.map(fc => ({
            subjectId: selectedNote.subjectId,
            deckName: `${selectedNote.title} Auto Deck`,
            front: fc.front,
            back: fc.back,
            category: fc.category || 'Auto-Generated'
          }))
        );
      }
    } catch (err: any) {
      console.error(err);
      alert('Failed to summarize note: ' + err.message);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleCopyContent = () => {
    if (!selectedNote) return;
    navigator.clipboard.writeText(selectedNote.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Academic Notes & AI Summarizer</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Rich markdown notes with instant AI concept extraction, formulas, and auto flashcard creation.
          </p>
        </div>

        <button
          id="btn-add-note"
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[550px]">
        {/* Left Sidebar: Folder & Search List (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {/* Search Bar */}
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search notes or tags..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            {/* Folder Pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-[11px]">
              {folders.map(f => (
                <button
                  key={f}
                  onClick={() => setSelectedFolder(f)}
                  className={`px-2.5 py-1 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                    selectedFolder === f
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Notes List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 p-2 space-y-1">
            {filteredNotes.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No notes found matching query.
              </div>
            ) : (
              filteredNotes.map(n => {
                const sub = subjects.find(s => s.id === n.subjectId);
                const isSelected = n.id === selectedNote?.id;

                return (
                  <div
                    key={n.id}
                    onClick={() => setSelectedNoteId(n.id)}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {sub?.name || 'General'}
                      </span>
                      <span className="text-[10px] text-slate-400">{n.updatedAt}</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{n.title}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                      {n.content.replace(/#|\*|`/g, '')}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Editor & AI Summary View (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {selectedNote ? (
            <div className="flex-1 flex flex-col overflow-y-auto p-6 space-y-6">
              {/* Note Header Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedNote.title}</h2>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center space-x-3">
                    <span>Folder: {selectedNote.folder}</span>
                    <span>•</span>
                    <span>Updated: {selectedNote.updatedAt}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    id="btn-ai-summarize-note"
                    onClick={handleAISummarize}
                    disabled={isSummarizing}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2 disabled:opacity-50"
                  >
                    {isSummarizing ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>AI Extracting...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>AI Summarize & Flashcards</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleCopyContent}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                    title="Copy Markdown"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => deleteNote(selectedNote.id)}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-red-500 hover:bg-red-50"
                    title="Delete Note"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* AI Summary Box if exists */}
              {selectedNote.aiSummary && (
                <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200 dark:border-blue-800 space-y-3">
                  <div className="flex items-center space-x-2 text-blue-900 dark:text-blue-200 font-bold text-sm">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>AI Note Summary & Concept Insights</span>
                  </div>

                  <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed font-medium">
                    {selectedNote.aiSummary}
                  </p>

                  {selectedNote.simplifiedExplanation && (
                    <div className="p-3 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-blue-200/50 dark:border-blue-800/50 text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-bold text-blue-700 dark:text-blue-300">Simplified Explanation: </span>
                      {selectedNote.simplifiedExplanation}
                    </div>
                  )}

                  {selectedNote.keyConcepts && selectedNote.keyConcepts.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedNote.keyConcepts.map((kc, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-blue-200/60 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200">
                          {kc}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Note Content Body */}
              <div className="prose dark:prose-invert max-w-none text-xs leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap font-mono bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800">
                {selectedNote.content}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400 text-xs">
              Select or create a note to view details.
            </div>
          )}
        </div>
      </div>

      {/* New Note Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Create New Note</h2>

            <form onSubmit={handleCreateSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Graph Algorithms & Dijkstra proofs"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subject
                  </label>
                  <select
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
                    Folder
                  </label>
                  <input
                    type="text"
                    placeholder="Lecture Notes"
                    value={formData.folder}
                    onChange={e => setFormData({ ...formData, folder: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Note Content (Markdown supported)
                </label>
                <textarea
                  rows={6}
                  value={formData.content}
                  onChange={e => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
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
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
