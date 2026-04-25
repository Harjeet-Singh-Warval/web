import React from 'react';

interface TodayTaskProps {
  day: number;
  task: string;
  isCompleted: boolean;
  onComplete: () => void;
  allDone: boolean;
}

const TodayTask: React.FC<TodayTaskProps> = ({ day, task, isCompleted, onComplete, allDone }) => {
  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl mb-8 relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#1D9E75]/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
      <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-blue-500/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>

      <div className="relative z-10">
        <p className="text-[#1D9E75] font-black tracking-widest uppercase text-sm mb-2">
          {allDone ? 'Challenge Complete' : `Day ${day} of 21`}
        </p>
        
        <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-6 leading-tight">
          {allDone ? (
            <span className="flex items-center gap-3 justify-center md:justify-start">
              <span>🎉 You did it!</span>
            </span>
          ) : (
            task
          )}
        </h2>

        {allDone ? (
          <p className="text-gray-500 text-lg mb-2">
            Congratulations! You've successfully completed the 21-day journey. You've built a powerful new habit.
          </p>
        ) : (
          <button
            onClick={onComplete}
            disabled={isCompleted}
            className={`
              w-full py-4 rounded-2xl font-black text-lg transition-all duration-300 transform active:scale-[0.98]
              ${isCompleted 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-none' 
                : 'bg-[#1D9E75] text-white hover:bg-[#16805E] shadow-lg shadow-[#1D9E75]/30 hover:shadow-xl hover:-translate-y-1'
              }
            `}
          >
            {isCompleted ? (
              <span className="flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                Done for today
              </span>
            ) : 'Mark as Completed'}
          </button>
        )}
      </div>
    </div>
  );
};

export default TodayTask;
