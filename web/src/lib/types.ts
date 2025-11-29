// src/lib/types.ts

// 1. User Stats
export interface User {
  id: string;
  name: string;
  email: string;
  xp: number;
  streak: number;
  level: number;
}

// 2. Course Structure
export interface Course {
  id: string;
  title: string;
  description: string;
  totalLessons: number;
  completedLessons: number;
  coverImage: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  price: string;
}

// 3. Quiz & Lesson Content (Interactive)
export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown text
  type: 'text';    // Text-based lessons
  xpReward: number;
  completed: boolean;
  quiz: QuizQuestion[]; // Mini-assessment
}

// 4. Exam Structure
export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface Exam {
  id: string;
  courseId: string;
  title: string;
  durationMinutes: number;
  questions: Question[];
}