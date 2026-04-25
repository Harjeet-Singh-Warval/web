import React from 'react';
import { MOTIVATIONAL_QUOTES } from '../data/challenges';

interface MotivationProps {
  completedCount: number;
}

const Motivation: React.FC<MotivationProps> = ({ completedCount }) => {
  // Use modulo to cycle through quotes based on progress, or just pick one
  // The user said "Cycles through an array of 7 motivational quotes based on days completed"
  const quoteIndex = completedCount % MOTIVATIONAL_QUOTES.length;
  const quote = MOTIVATIONAL_QUOTES[quoteIndex];

  return (
    <div className="text-center py-8 px-4 mt-4 animate-fade-in">
      <p className="text-gray-400 text-sm uppercase tracking-widest mb-2 font-semibold">Today's Motivation</p>
      <blockquote className="text-xl md:text-2xl font-medium text-gray-700 italic">
        "{quote}"
      </blockquote>
    </div>
  );
};

export default Motivation;
