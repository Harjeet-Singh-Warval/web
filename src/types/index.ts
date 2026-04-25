export interface Challenge {
  id: number;
  icon: string;
  name: string;
  description: string;
  tasks: string[];
}

export interface HabitState {
  challenge: number | null; // index of selected challenge, -1 for custom
  customName: string;
  days: boolean[];          // array of 21 booleans
  started: boolean;
  reminderTime: string;     // HH:mm
  notificationsEnabled: boolean;
}

export interface Stats {
  currentStreak: number;
  daysRemaining: number;
  completionPercentage: number;
}
