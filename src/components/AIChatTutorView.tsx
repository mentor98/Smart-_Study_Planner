import React, { useState, useRef, useEffect } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { requestAIChatTutorReply } from '../services/aiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, Sparkles, RefreshCw, BookOpen, Brain, Zap, CheckCircle2 } from 'lucide-react';

export const AIChatTutorView: React.FC = () => {
  const { subjects, notes } = usePlanner();

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [tutorMode, setTutorMode] = useState<'Explainer' | 'Problem Solver' | 'Quizzer' | 'Essay Coach'>('Explainer');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_init',
      sender: 'ai',
      text: `Hello! I'm your AI Study Assistant & Tutor. I've reviewed your active courses and notes. How can I help you master your subjects today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedSub = subjects.find(s => s.id === selectedSubjectId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'msg_usr_' + Date.now(),
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const activeSubjectNotes = notes.filter(n => n.subjectId === selectedSubjectId);
      const noteContext = activeSubjectNotes.map(n => `${n.title}: ${n.content}`).join('\n\n');

      const history = messages.map(m => ({
        role: m.sender === 'user' ? ('user' as const) : ('model' as const),
        text: m.text
      }));

      const responseText = await requestAIChatTutorReply(
        userMsg.text,
        history,
        selectedSub?.name
      );

      const aiMsg: ChatMessage = {
        id: 'msg_ai_' + Date.now(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: 'msg_err_' + Date.now(),
          sender: 'ai',
          text: 'Apologies, I encountered an error connecting to Gemini. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-[calc(100vh-140px)] min-h-[600px] flex flex-col text-white">
      {/* Header & Mode Controls */}
      <div className="bg-[#1E293B] rounded-3xl border border-white/5 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center space-x-2">
            <Bot className="w-6 h-6 text-indigo-400" />
            <span>AI Chat Tutor & Concept Explainer</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            24/7 personal academic tutor trained on your exact course notes & weak topics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Subject Selector */}
          <select
            value={selectedSubjectId}
            onChange={e => setSelectedSubjectId(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-white/5 bg-[#0F172A] text-white font-semibold focus:outline-none"
          >
            {subjects.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          {/* Mode Tabs */}
          <div className="p-1 rounded-xl bg-[#0F172A] border border-white/5 flex items-center font-bold">
            {['Explainer', 'Problem Solver', 'Quizzer', 'Essay Coach'].map(m => (
              <button
                key={m}
                onClick={() => setTutorMode(m as any)}
                className={`px-3 py-1.5 rounded-lg transition-all text-xs ${
                  tutorMode === m
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Conversation Box */}
      <div className="flex-1 rounded-3xl bg-[#1E293B] border border-white/5 shadow-xl overflow-hidden flex flex-col">
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xs ${
                  msg.sender === 'user' ? 'bg-indigo-600 shadow-md shadow-indigo-500/20' : 'bg-slate-800 border border-white/5 text-indigo-400'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-2xl p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-500/20'
                    : 'bg-[#0F172A] text-slate-200 rounded-tl-none border border-white/5'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
                <div
                  className={`text-[9px] mt-1.5 ${
                    msg.sender === 'user' ? 'text-indigo-200 text-right' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 border border-white/5 text-indigo-400 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl rounded-tl-none bg-[#0F172A] border border-white/5 text-xs text-slate-400 flex items-center space-x-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                <span>AI Tutor processing your query...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3.5 border-t border-white/5 flex items-center space-x-2 bg-[#0F172A]">
          <input
            type="text"
            placeholder={`Ask a question in ${selectedSub?.name || 'Subject'} (${tutorMode} Mode)...`}
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1 px-4 py-3 text-xs rounded-xl border border-white/5 bg-[#1E293B] text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-all flex items-center space-x-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </form>
      </div>
    </div>
  );
};
