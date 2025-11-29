import { create } from 'zustand';
import axios from 'axios';
import { User, Course, Lesson } from './types';

// API Configuration
const API_URL = 'http://localhost:4000';

export interface AppState {
  user: User | null;
  token: string | null;
  courses: Course[];
  activeLessons: Lesson[];
  isLoading: boolean;
  
  // Auth Actions
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;

  // Data Actions
  fetchCourses: () => Promise<void>;
  fetchCourseDetails: (courseId: string) => Promise<void>;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // --- INITIAL STATE ---
  user: null, 
  // Check localStorage safely to prevent hydration mismatch
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null, 
  courses: [],
  activeLessons: [],
  isLoading: false,

  // --- AUTH ACTIONS ---
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });
      const { access_token, user } = res.data;
      
      // Save to LocalStorage
      localStorage.setItem('token', access_token);
      
      set({ user, token: access_token, isLoading: false });
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      set({ isLoading: false });
      return false;
    }
  },

  register: async (email, password, name) => {
    set({ isLoading: true });
    try {
      await axios.post(`${API_URL}/auth/register`, { email, password, name });
      // Auto-login after register
      return await get().login(email, password);
    } catch (error) {
      console.error('Registration failed:', error);
      set({ isLoading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  // --- DATA FETCHING ACTIONS ---
  fetchCourses: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get(`${API_URL}/courses`);
      set({ courses: response.data, isLoading: false });
    } catch (error) {
      console.error('Failed to fetch courses:', error);
      set({ isLoading: false });
    }
  },

  fetchCourseDetails: async (courseId: string) => {
    set({ isLoading: true });
    const { user } = get();
    
    // Safety check: if no user is logged in, we fetch without userId (progress won't track)
    const userIdQuery = user ? `?userId=${user.id}` : '';

    try {
      const response = await axios.get(`${API_URL}/courses/${courseId}${userIdQuery}`);
      const courseData = response.data;
      
      set((state) => ({ 
        courses: state.courses.map(c => c.id === courseId ? courseData : c),
        activeLessons: courseData.lessons || [],
        isLoading: false 
      }));
    } catch (error) {
      console.error('Failed to fetch course details:', error);
      set({ isLoading: false });
    }
  },

  // --- LOCAL/OPTIMISTIC ACTIONS ---
  addXp: (amount) => set((state) => 
    state.user ? { user: { ...state.user, xp: state.user.xp + amount } } : {}
  ),

  completeLesson: async (lessonId) => {
    const { user, activeLessons } = get();
    
    // 1. Optimistic Update (Update UI immediately)
    set({
      activeLessons: activeLessons.map(l => 
        l.id === lessonId ? { ...l, completed: true } : l
      )
    });

    // 2. Save to Backend (if logged in)
    if (user) {
      try {
        await axios.post(`${API_URL}/courses/complete`, {
          userId: user.id,
          lessonId: lessonId
        });
      } catch (error) {
        console.error("Failed to save progress", error);
      }
    }
  },
}));