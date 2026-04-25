import React from 'react';
import type { Stats } from '../types';

interface StatsBarProps {
  stats: Stats;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  const cards = [
    { label: 'Current Streak', value: `${stats.currentStreak} Days`, icon: '🔥' },
    { label: 'Days Remaining', value: stats.daysRemaining, icon: '⏳' },
    { label: 'Completion', value: `${stats.completionPercentage}%`, icon: '🎯' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {cards.map((card, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">{card.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
          </div>
          <span className="text-3xl bg-gray-50 p-3 rounded-xl">{card.icon}</span>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
