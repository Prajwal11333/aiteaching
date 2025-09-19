export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  level: number;
  xp: number;
  badges: Badge[];
  completedTopics: string[];
  currentStreak: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface Lesson {
  id: string;
  topic: string;
  content: {
    text: string;
    audioUrl?: string;
    imageUrl?: string;
  };
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  completedAt?: Date;
  progress: number;
  quiz?: Quiz;
}

export interface Quiz {
  id: string;
  questions: Question[];
  score?: number;
  completedAt?: Date;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Analytics {
  totalUsers: number;
  activeUsers: number;
  totalLessons: number;
  popularTopics: Array<{ topic: string; count: number }>;
  averageScore: number;
  completionRate: number;
}