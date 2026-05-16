import { create } from 'zustand';
import axios from 'axios';

interface Habit {
  _id: string;
  name: string;
  color: string;
  streak: number;
  completedDates: string[];
}

interface HabitState {
  habits: Habit[];
  loading: boolean;
  fetchHabits: () => Promise<void>;
  toggleHabit: (id: string) => Promise<void>;
  addHabit: (name: string, color: string) => Promise<void>;
}

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  loading: false,
  fetchHabits: async () => {
    set({ loading: true });
    try {
      const res = await api.get('/habits');
      set({ habits: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },
  toggleHabit: async (id) => {
    try {
      const res = await api.patch(`/habits/${id}/toggle`);
      set({ habits: get().habits.map(h => h._id === id ? res.data : h) });
    } catch (error) {}
  },
  addHabit: async (name, color) => {
    try {
      const res = await api.post('/habits', { name, color });
      set({ habits: [...get().habits, res.data] });
    } catch (error) {}
  }
}));
