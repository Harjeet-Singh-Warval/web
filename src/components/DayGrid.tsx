import React from 'react';

interface DayGridProps {

  days: boolean[];
  currentDay: number;
  onToggle: (index: number) => void;
}

const DayGrid: React.FC<DayGridProps> = ({ days, currentDay, onToggle }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
      <h3 className="text-gray-900 font-bold mb-4 flex items-center gap-2">
        <span>21 Days Progress</span>
        <span className="text-xs font-normal text-gray-400 bg-gray-50 px-2 py-1 rounded-full uppercase tracking-wider">Tracker</span>
      </h3>
      <div className="grid grid-cols-7 gap-2">
        {days.map((isCompleted, i) => {
          const dayNum = i + 1;
          const isToday = dayNum === currentDay && !isCompleted;
          
          return (
            <button
              key={i}
              onClick={() => onToggle(i)}
              className={`
                aspect-square rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300
                ${isCompleted ? 'bg-[#1D9E75] text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}
                ${isToday ? 'ring-2 ring-[#1D9E75] ring-offset-2' : ''}
                relative group
              `}
            >
              {isCompleted ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                dayNum
              )}
              {isToday && <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#1D9E75] rounded-full animate-pulse border-2 border-white"></span>}
            </button>
          )
        })}
      </div>
    </div>
  );
};

export default DayGrid;
