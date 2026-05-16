import { create } from 'zustand';
import axios from 'axios';

interface User {
  id: string;
  name: string;
  email: string;
  xp: number;
  level: number;
  streak: number;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

const API_URL = 'http://localhost:5000/api/auth';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      set({ user: res.data.user, token: res.data.token, loading: false });
    } catch (error: any) {
      set({ loading: false, error: error.response?.data?.message || 'Login failed' });
      throw error;
    }
  },
  register: async (name, email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.post(`${API_URL}/register`, { name, email, password });
      localStorage.setItem('token', res.data.token);
      set({ user: res.data.user, token: res.data.token, loading: false });
    } catch (error: any) {
      set({ loading: false, error: error.response?.data?.message || 'Registration failed' });
      throw error;
    }
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, error: null });
  },
  checkAuth: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    set({ loading: true });
    try {
      const res = await axios.get(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ user: res.data, token, loading: false });
    } catch (error) {
      localStorage.removeItem('token');
      set({ token: null, user: null, loading: false });
    }
  }
}));
