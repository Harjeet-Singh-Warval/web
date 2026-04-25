import React from 'react';
import type { HabitState } from './types';
import { useHabitState } from './hooks/useHabitState';
import { PREBUILT_CHALLENGES } from './data/challenges';
import ChallengeGrid from './components/ChallengeGrid';
import StatsBar from './components/StatsBar';
import TodayTask from './components/TodayTask';
import DayGrid from './components/DayGrid';
import Motivation from './components/Motivation';
import ReminderSettings from './components/ReminderSettings';
import { useNotifications } from './hooks/useNotifications';

const App: React.FC = () => {
  const { 
    state, 
    selectChallenge, 
    toggleDay, 
    resetProgress, 
    stats, 
    currentDay, 
    isCompleted,
    updateSettings,
    goHome
  } = useHabitState();

  const activeChallenge = state.challenge === null 
    ? null 
    : state.challenge === -1 
      ? { name: state.customName, tasks: new Array(21).fill('Keep working on your goal!') }
      : PREBUILT_CHALLENGES[state.challenge];

  const { requestPermission } = useNotifications(
    state.notificationsEnabled,
    state.reminderTime,
    state.days[currentDay - 1] || false,
    activeChallenge?.name || 'Habit'
  );

  console.log('App Render:', { started: state.started, challenge: state.challenge, hasActive: !!activeChallenge });

  if (!state.started || state.challenge === null || !activeChallenge) {
    return (
      <div className="min-h-screen bg-gray-50 uppercase tracking-tight">
        <ChallengeGrid onSelect={selectChallenge} />
      </div>
    );
  }

  const currentTaskText = activeChallenge.tasks[currentDay - 1] || 'Your daily task';

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-[#1D9E75]/20">
      <header className="bg-white border-b border-gray-100 py-6 px-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl md:text-2xl font-black text-gray-900 uppercase tracking-tight">
              HabitSnap <span className="text-[#1D9E75]">2.0</span>
            </h1>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
              Project: {activeChallenge.name}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={goHome}
              className="bg-gray-50 text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-xl font-bold text-sm transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              New Challenge
            </button>
            <button 
              onClick={resetProgress}
              className="text-gray-400 hover:text-red-500 font-bold text-sm uppercase tracking-wider transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-8">
        <StatsBar stats={stats} />
        
        <TodayTask 
          day={currentDay} 
          task={currentTaskText}
          isCompleted={state.days[currentDay - 1]}
          onComplete={() => toggleDay(currentDay - 1)}
          allDone={isCompleted}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <DayGrid 
              days={state.days} 
              currentDay={currentDay} 
              onToggle={toggleDay} 
            />
          </div>
          <div className="md:col-span-1">
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-8 mb-4">
               <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <span className="w-2 h-2 bg-[#1D9E75] rounded-full"></span>
                 Current Quote
               </h3>
               <Motivation completedCount={state.days.filter(d => d).length} />
             </div>
             
             <ReminderSettings 
               enabled={state.notificationsEnabled}
               time={state.reminderTime}
               onUpdate={(settings) => {
                 console.log('App: onUpdate settings', settings);
                 const newSettings: Partial<Pick<HabitState, 'reminderTime' | 'notificationsEnabled'>> = {};
                 if (settings.enabled !== undefined) newSettings.notificationsEnabled = settings.enabled;
                 if (settings.time !== undefined) newSettings.reminderTime = settings.time;
                 updateSettings(newSettings);
               }}
               onRequestPermission={requestPermission}
             />
          </div>
        </div>
      </main>

      <footer className="py-12 text-center text-gray-300 text-sm font-medium">
        Built with persistence & 21 days of focus.
      </footer>
    </div>
  );
};

export default App;
