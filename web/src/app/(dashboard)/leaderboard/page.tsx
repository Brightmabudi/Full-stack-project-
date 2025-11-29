'use client';
import { useAppStore } from '@/lib/store';
import { Medal, Trophy, Crown, User } from 'lucide-react';
import { clsx } from 'clsx';

export default function LeaderboardPage() {
  const { user } = useAppStore();

  // Mock Data for other students
  const leaderboardData = [
    { id: 'u2', name: 'Sarah Chen', xp: 2400, streak: 12, avatar: 'bg-purple-500' },
    { id: 'u3', name: 'Mike Ross', xp: 2150, streak: 8, avatar: 'bg-green-500' },
    { id: 'u1', name: user.name, xp: user.xp, streak: user.streak, avatar: 'bg-blue-600' }, // YOU
    { id: 'u4', name: 'Jessica Pearson', xp: 900, streak: 3, avatar: 'bg-yellow-500' },
    { id: 'u5', name: 'Louis Litt', xp: 650, streak: 0, avatar: 'bg-red-500' },
  ].sort((a, b) => b.xp - a.xp); // Sort by highest XP

  return (
    <div className="max-w-2xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Weekly Leaderboard 🏆</h1>
        <p className="text-gray-500">Top learners this week. Keep learning to climb the ranks!</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {leaderboardData.map((student, index) => {
          const isMe = student.id === 'u1';
          const rank = index + 1;

          return (
            <div 
              key={student.id}
              className={clsx(
                "flex items-center p-4 border-b border-gray-100 last:border-0 transition hover:bg-gray-50",
                isMe && "bg-blue-50 hover:bg-blue-50 ring-1 ring-inset ring-blue-100"
              )}
            >
              {/* Rank Number / Icon */}
              <div className="w-12 flex-shrink-0 font-bold text-gray-500 text-center">
                {rank === 1 && <Crown className="w-6 h-6 text-yellow-500 mx-auto fill-current" />}
                {rank === 2 && <Medal className="w-6 h-6 text-gray-400 mx-auto" />}
                {rank === 3 && <Medal className="w-6 h-6 text-orange-400 mx-auto" />}
                {rank > 3 && `#${rank}`}
              </div>

              {/* Avatar */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mx-4 ${student.avatar}`}>
                {student.name.charAt(0)}
              </div>

              {/* Name & Streak */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                    <h3 className={clsx("font-bold", isMe ? "text-blue-700" : "text-gray-900")}>
                        {student.name} {isMe && "(You)"}
                    </h3>
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                    🔥 {student.streak} day streak
                </div>
              </div>

              {/* XP Score */}
              <div className="font-mono font-bold text-lg text-gray-700">
                {student.xp} <span className="text-xs text-gray-400 font-normal">XP</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}