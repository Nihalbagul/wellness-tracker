export interface User {
  id: string;
  email: string;
  name: string;
  partnerId?: string;
  createdAt: Date;
  onboardingCompleted: boolean;
}

export interface DailyCheckIn {
  id: string;
  userId: string;
  date: string;
  mood: 'great' | 'good' | 'okay' | 'tired' | 'stressed';
  energyLevel: number; // 1-10
  sleepHours: number;
  notes?: string;
  createdAt: Date;
}

export interface FoodLog {
  id: string;
  userId: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  aiAnalysis?: {
    calories?: number;
    nutrients?: {
      protein?: number;
      carbs?: number;
      fats?: number;
    };
    suggestions?: string;
  };
  createdAt: Date;
}

export interface StepsData {
  id: string;
  userId: string;
  date: string;
  steps: number;
  distance?: number; // in km
  calories?: number;
  syncedAt: Date;
}

export interface PartnerSync {
  userId: string;
  partnerId: string;
  lastSyncedAt: Date;
  sharedData: {
    steps: boolean;
    checkIns: boolean;
    foodLogs: boolean;
  };
}

export type OnboardingStep = 'welcome' | 'profile' | 'goals' | 'partner' | 'complete';

