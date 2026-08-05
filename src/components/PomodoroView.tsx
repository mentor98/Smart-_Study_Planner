import React, { useState, useEffect, useRef } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize2, Minimize2, Sparkles, Clock, Flame } from 'lucide-react';

export const PomodoroView: React.FC = () => {
  const { addFocusMinutes, totalFocusMinutesToday } = usePlanner();

  const [mode, setMode] = useState<'study' | 'shortBreak' | 'longBreak'>('study');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sound Synthesizer State (Rain / Waves / White Noise / LoFi Synth)
  const [soundType, setSoundType] = useState<'off' | 'rain' | 'waves' | 'brownNoise' | 'lofi'>('off');
  const [volume, setVolume] = useState(0.3);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  const modeDurations = {
    study: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  // Timer loop
  useEffect(() => {
    let interval: any = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (mode === 'study') {
        addFocusMinutes(25);
        alert('Pomodoro completed! Take a 5-minute break.');
        setMode('shortBreak');
        setTimeLeft(modeDurations.shortBreak);
      } else {
        alert('Break finished! Ready to lock in for another study session?');
        setMode('study');
        setTimeLeft(modeDurations.study);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const handleSwitchMode = (newMode: 'study' | 'shortBreak' | 'longBreak') => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(modeDurations[newMode]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(modeDurations[mode]);
  };

  // Web Audio Synth Generator for Ambient Noise
  useEffect(() => {
    if (soundType === 'off') {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Generate brown/pink noise
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const gainNode = ctx.createGain();
      gainNode.gain.value = volume;

      // Filter for rain / waves effect
      const filter = ctx.createBiquadFilter();
      filter.type = soundType === 'rain' ? 'bandpass' : soundType === 'waves' ? 'lowpass' : 'lowpass';
      filter.frequency.value = soundType === 'rain' ? 1000 : 400;

      whiteNoise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      whiteNoise.start();
      noiseNodeRef.current = whiteNoise;
    } catch (e) {
      console.error('Audio synth error:', e);
    }

    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, [soundType]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`;

  return (
    <div className={`p-4 md:p-6 space-y-6 max-w-7xl mx-auto ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 text-white flex flex-col justify-center items-center' : ''}`}>
      {/* Header */}
      {!isFullscreen && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Pomodoro Focus Timer</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Custom interval study timer with ambient audio synthesizer & distraction-free mode.
            </p>
          </div>

          <button
            onClick={() => setIsFullscreen(true)}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center space-x-2"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Fullscreen Focus Mode</span>
          </button>
        </div>
      )}

      {/* Main Timer Dial Card */}
      <div className="max-w-xl mx-auto p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-8 relative overflow-hidden">
        {isFullscreen && (
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
          >
            <Minimize2 className="w-5 h-5" />
          </button>
        )}

        {/* Mode Selector Tabs */}
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
          <button
            onClick={() => handleSwitchMode('study')}
            className={`px-4 py-2 rounded-xl transition-all ${
              mode === 'study' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Deep Study (25m)
          </button>
          <button
            onClick={() => handleSwitchMode('shortBreak')}
            className={`px-4 py-2 rounded-xl transition-all ${
              mode === 'shortBreak' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Short Break (5m)
          </button>
          <button
            onClick={() => handleSwitchMode('longBreak')}
            className={`px-4 py-2 rounded-xl transition-all ${
              mode === 'longBreak' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Long Break (15m)
          </button>
        </div>

        {/* Big Display Clock */}
        <div className="py-6">
          <div className="text-7xl md:text-8xl font-black font-mono tracking-tight text-slate-900 dark:text-white">
            {formattedTime}
          </div>
          <p className="text-xs text-slate-400 font-semibold mt-3 uppercase tracking-widest">
            {mode === 'study' ? 'Focus Session Active' : 'Rest & Recharge Window'}
          </p>
        </div>

        {/* Play/Pause & Reset Controls */}
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-8 py-4 rounded-2xl font-black text-sm text-white shadow-xl transition-all transform active:scale-95 flex items-center space-x-2 ${
              isRunning ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5 fill-white" />
                <span>Pause Timer</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-white" />
                <span>Start Focus Session</span>
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Ambient Sound Audio Synthesizer Controls */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs">
          <div className="flex items-center justify-between text-slate-500 font-bold uppercase tracking-wider">
            <span>Ambient White Noise Generator</span>
            <Volume2 className="w-4 h-4 text-blue-500" />
          </div>

          <div className="grid grid-cols-5 gap-2">
            {[
              { id: 'off', label: 'Mute' },
              { id: 'rain', label: 'Rain' },
              { id: 'waves', label: 'Ocean' },
              { id: 'brownNoise', label: 'Brown Noise' },
              { id: 'lofi', label: 'Deep Focus' }
            ].map(snd => (
              <button
                key={snd.id}
                onClick={() => setSoundType(snd.id as any)}
                className={`py-2 rounded-xl font-bold transition-all ${
                  soundType === snd.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {snd.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
