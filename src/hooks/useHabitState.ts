import { useState, useEffect } from 'react';
import type { HabitState, Stats } from '../types';

const STORAGE_KEY = 'habit21';

const initialState: HabitState = {
  challenge: null,
  customName: '',
  days: new Array(21).fill(false),
  started: false,
  reminderTime: '09:00',
  notificationsEnabled: false,
};

export const useHabitState = () => {
  const [state, setState] = useState<HabitState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const selectChallenge = (index: number, customName: string = '') => {
    if (state.started && !confirm('Switching challenges will reset your current progress. Continue?')) {
      return;
    }
    setState({
      challenge: index,
      customName: index === -1 ? customName : '',
      days: new Array(21).fill(false),
      started: true,
      reminderTime: '09:00',
      notificationsEnabled: false,
    });
  };

  const updateSettings = (settings: Partial<Pick<HabitState, 'reminderTime' | 'notificationsEnabled'>>) => {
    setState((prev) => ({ ...prev, ...settings }));
  };


  const toggleDay = (index: number) => {
    const newDays = [...state.days];
    newDays[index] = !newDays[index];
    setState((prev) => ({ ...prev, days: newDays }));
  };

  const goHome = () => {
    setState((prev) => ({ ...prev, started: false }));
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all progress?')) {
      setState(initialState);
    }
  };

  const completedDaysCount = state.days.filter((d) => d).length;
  const currentDay = Math.min(completedDaysCount + 1, 21);
  
  // Streak logic: count backwards from the last completed day until a false is found
  const calculateStreak = () => {
    let streak = 0;
    // Find the last completed day index
    let lastChecked = -1;
    for (let i = state.days.length - 1; i >= 0; i--) {
        if (state.days[i]) {
            lastChecked = i;
            break;
        }
    }

    if (lastChecked === -1) return 0;

    for (let i = lastChecked; i >= 0; i--) {
      if (state.days[i]) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const stats: Stats = {
    currentStreak: calculateStreak(),
    daysRemaining: 21 - completedDaysCount,
    completionPercentage: Math.round((completedDaysCount / 21) * 100),
  };

  return {
    state,
    selectChallenge,
    toggleDay,
    resetProgress,
    updateSettings,
    goHome,
    stats,
    currentDay,
    isCompleted: completedDaysCount === 21,
  };
};
