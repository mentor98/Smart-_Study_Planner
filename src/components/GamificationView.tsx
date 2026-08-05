import React from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Flame, Trophy, Award, Zap, Star, Shield, Users, CheckCircle2 } from 'lucide-react';

const mockLeaderboard = [
  { rank: 1, name: 'Alex M. (You)', xp: 1250, streak: 7, level: 3, badge: '🔥 Focus Legend' },
  { rank: 2, name: 'Sarah K.', xp: 1180, streak: 6, level: 3, badge: '⚡ Math Wizard' },
  { rank: 3, name: 'David L.', xp: 950, streak: 4, level: 2, badge: '📚 Night Owl' },
  { rank: 4, name: 'Emily R.', xp: 820, streak: 5, level: 2, badge: '🎯 Early Bird' },
  { rank: 5, name: 'Michael T.', xp: 640, streak: 3, level: 1, badge: '🌱 Scholar' }
];

export const GamificationView: React.FC = () => {
  const { xp, level, streakDays, achievements } = usePlanner();

  const nextLevelXp = level * 500;
  const xpInCurrentLevel = xp % 500;
  const progressPct = Math.min(100, Math.round((xpInCurrentLevel / 500) * 100));

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Gamification & Achievement League</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Earn XP for completing study sessions, keep your daily study streak alive & unlock study badges.
          </p>
        </div>
      </div>

      {/* Hero Stats Card */}
      <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-slate-950 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1">
          <div className="text-xs font-black uppercase tracking-wider text-slate-900/80">Study Level</div>
          <div className="text-4xl font-black">Level {level} Scholar</div>
          <div className="pt-2">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>{xpInCurrentLevel} / 500 XP</span>
              <span>{progressPct}% to Level {level + 1}</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950/20 rounded-full overflow-hidden">
              <div className="h-full bg-slate-950 rounded-full transition-all" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-xs font-black uppercase tracking-wider text-slate-900/80">Active Streak</div>
          <div className="text-4xl font-black flex items-center space-x-2">
            <Flame className="w-9 h-9 fill-slate-950" />
            <span>{streakDays} Days</span>
          </div>
          <p className="text-xs font-bold text-slate-900/80 mt-1">
            Complete at least 1 study session today to extend streak!
          </p>
        </div>

        <div className="space-y-1">
          <div className="text-xs font-black uppercase tracking-wider text-slate-900/80">Total Experience</div>
          <div className="text-4xl font-black">{xp} XP</div>
          <p className="text-xs font-bold text-slate-900/80 mt-1">
            +{xp % 100} XP earned this week
          </p>
        </div>
      </div>

      {/* Achievements Badges Grid */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <span>Unlocked Badges & Trophies</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map(badge => (
            <div
              key={badge.id}
              className={`p-4 rounded-xl border flex items-start space-x-3 transition-all ${
                badge.unlocked
                  ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800'
                  : 'bg-slate-50 dark:bg-slate-800/20 border-slate-200 dark:border-slate-800 opacity-50'
              }`}
            >
              <div className="text-2xl">{badge.icon}</div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">{badge.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{badge.description}</div>
                <div className="text-[10px] font-bold text-amber-600 dark:text-amber-400 mt-1">
                  {badge.unlocked ? 'Unlocked ✓' : 'Locked'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Peer Leaderboard Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Users className="w-5 h-5 text-blue-600" />
          <span>Class Study Leaderboard</span>
        </h2>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {mockLeaderboard.map(user => (
            <div key={user.rank} className="py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className={`w-6 text-center font-black ${user.rank === 1 ? 'text-amber-500 text-sm' : 'text-slate-400'}`}>
                  #{user.rank}
                </span>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>{user.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {user.badge}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 font-bold text-slate-700 dark:text-slate-300">
                <span className="flex items-center space-x-1 text-amber-500">
                  <Flame className="w-3.5 h-3.5 fill-amber-500" />
                  <span>{user.streak}d</span>
                </span>
                <span>{user.xp} XP</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
