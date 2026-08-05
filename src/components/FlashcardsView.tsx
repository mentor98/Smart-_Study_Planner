import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { requestAIFlashcards } from '../services/aiService';
import { Flashcard } from '../types';
import {
  Zap,
  Plus,
  RotateCw,
  CheckCircle,
  Sparkles,
  Shuffle,
  Trash2,
  RefreshCw,
  BrainCircuit,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const FlashcardsView: React.FC = () => {
  const { flashcards, subjects, addFlashcards, updateFlashcard, deleteFlashcard } = usePlanner();

  const [selectedDeck, setSelectedDeck] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  // AI Generator Form State
  const [aiTopic, setAiTopic] = useState('');
  const [aiSubjectId, setAiSubjectId] = useState(subjects[0]?.id || '');
  const [aiCount, setAiCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);

  const decks = Array.from(new Set(['All', ...flashcards.map(f => f.deckName || 'General Deck')]));

  const activeCards = flashcards.filter(f => {
    if (selectedDeck !== 'All' && f.deckName !== selectedDeck) return false;
    return true;
  });

  const currentCard: Flashcard | undefined = activeCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev + 1) % Math.max(1, activeCards.length));
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev - 1 + activeCards.length) % Math.max(1, activeCards.length));
  };

  const handleRateCard = (rating: 'Easy' | 'Good' | 'Hard') => {
    if (!currentCard) return;
    updateFlashcard(currentCard.id, {
      difficultyRating: rating,
      lastReviewed: new Date().toISOString().split('T')[0]
    });
    handleNext();
  };

  const handleGenerateAiFlashcards = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic) return;
    setIsGenerating(true);

    try {
      const sub = subjects.find(s => s.id === aiSubjectId);
      const generated = await requestAIFlashcards(aiTopic, sub?.name || 'General', aiCount);

      addFlashcards(
        generated.map(g => ({
          subjectId: aiSubjectId,
          deckName: `${sub?.name || 'Subject'} - ${aiTopic}`,
          front: g.front,
          back: g.back,
          category: g.category || aiTopic
        }))
      );

      setIsAiModalOpen(false);
      setAiTopic('');
    } catch (err: any) {
      console.error(err);
      alert('Failed to generate flashcards: ' + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Flashcards & Spaced Repetition</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Active recall practice with spaced repetition intervals & AI card creation.
          </p>
        </div>

        <button
          id="btn-ai-generate-flashcards"
          onClick={() => setIsAiModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>AI Generate Flashcards</span>
        </button>
      </div>

      {/* Deck Selector Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 text-xs">
        {decks.map(deck => (
          <button
            key={deck}
            onClick={() => {
              setSelectedDeck(deck);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              selectedDeck === deck
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {deck}
          </button>
        ))}
      </div>

      {/* Main Interactive Flip Card Viewer */}
      {activeCards.length > 0 && currentCard ? (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-2">
            <span>Card {currentIndex + 1} of {activeCards.length}</span>
            <span>Deck: {currentCard.deckName}</span>
          </div>

          {/* Flip Container */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full h-80 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl cursor-pointer p-8 flex flex-col justify-between transition-all hover:scale-[1.01] relative overflow-hidden"
          >
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span className="uppercase tracking-wider">{isFlipped ? 'Answer (Back)' : 'Question (Front)'}</span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Click or Space to Flip
              </span>
            </div>

            <div className="text-center my-auto px-4">
              <p className="text-base md:text-lg font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-wrap">
                {isFlipped ? currentCard.back : currentCard.front}
              </p>
            </div>

            <div className="text-center text-xs text-slate-400 font-medium">
              {currentCard.category && <span>Topic: {currentCard.category}</span>}
            </div>
          </div>

          {/* Spaced Repetition Feedback Buttons */}
          <div className="flex items-center justify-center space-x-3 pt-2">
            <button
              onClick={() => handleRateCard('Hard')}
              className="px-5 py-2.5 rounded-xl bg-red-100 dark:bg-red-950/60 hover:bg-red-200 text-red-700 dark:text-red-300 font-bold text-xs transition-colors"
            >
              Hard (Review Soon)
            </button>
            <button
              onClick={() => handleRateCard('Good')}
              className="px-5 py-2.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-800 dark:text-amber-300 font-bold text-xs transition-colors"
            >
              Good
            </button>
            <button
              onClick={() => handleRateCard('Easy')}
              className="px-5 py-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 hover:bg-emerald-200 text-emerald-800 dark:text-emerald-300 font-bold text-xs transition-colors"
            >
              Easy (Mastered)
            </button>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={handlePrev}
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center space-x-2 hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Card</span>
            </button>

            <button
              onClick={handleNext}
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center space-x-2 hover:bg-slate-50"
            >
              <span>Next Card</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-slate-400 text-xs">
          No flashcards in this deck. Click "AI Generate Flashcards" to create new cards.
        </div>
      )}

      {/* AI Flashcard Generator Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-base">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>AI Flashcard Deck Generator</span>
            </div>

            <form onSubmit={handleGenerateAiFlashcards} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Subject *
                </label>
                <select
                  value={aiSubjectId}
                  onChange={e => setAiSubjectId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Topic or Concept Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dynamic Programming & Memoization"
                  value={aiTopic}
                  onChange={e => setAiTopic(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Number of Cards
                </label>
                <input
                  type="number"
                  min="3"
                  max="15"
                  value={aiCount}
                  onChange={e => setAiCount(parseInt(e.target.value) || 5)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAiModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center space-x-2"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Generating Deck...</span>
                    </>
                  ) : (
                    <span>Generate Deck</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
