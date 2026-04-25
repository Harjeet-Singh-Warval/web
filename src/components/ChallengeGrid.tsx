import React, { useState } from 'react';
import { PREBUILT_CHALLENGES } from '../data/challenges';

interface ChallengeGridProps {
  onSelect: (index: number, customName?: string) => void;
}

const ChallengeGrid: React.FC<ChallengeGridProps> = ({ onSelect }) => {
  const [customInput, setCustomInput] = useState('');
  console.log('ChallengeGrid rendering, challenges:', PREBUILT_CHALLENGES.length);

  return (

    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 mb-4">21 Days Challenge</h1>
        <p className="text-gray-500 text-lg italic">Build a new habit — one day at a time</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {PREBUILT_CHALLENGES.map((challenge, i) => (
          <button
            key={challenge.id}
            onClick={() => onSelect(i)}
            className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#1D9E75]/30 transition-all text-left flex flex-col items-start gap-3 active:scale-95"
          >
            <span className="text-4xl bg-gray-50 p-4 rounded-2xl group-hover:bg-[#1D9E75]/10 transition-colors">
              {challenge.icon}
            </span>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">{challenge.name}</h3>
              <p className="text-gray-500 text-sm">{challenge.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-dashed border-gray-200">
        <h3 className="font-bold text-gray-900 mb-4 text-center">Or create your own...</h3>
        <div className="flex gap-2 max-w-md mx-auto">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="e.g. Learn Coding"
            className="flex-1 bg-gray-50 border border-transparent focus:border-[#1D9E75] focus:bg-white px-4 py-3 rounded-xl outline-none transition-all"
          />
          <button
            onClick={() => customInput && onSelect(-1, customInput)}
            className="bg-[#1D9E75] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#16805E] transition-all disabled:opacity-50 active:scale-95"
            disabled={!customInput.trim()}
          >
            Set
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChallengeGrid;
