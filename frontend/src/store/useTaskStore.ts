import { create } from 'zustand';
import axios from 'axios';

interface Task {
  _id: string;
  title: string;
  status: string;
  priority: string;
  category: string;
  subtasks: { title: string; completed: boolean }[];
}

interface TaskState {
  tasks: Task[];
  loading: boolean;
  fetchTasks: () => Promise<void>;
  addTask: (title: string) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

// Axios instance with interceptor for auth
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

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  loading: false,
  fetchTasks: async () => {
    set({ loading: true });
    try {
      const res = await api.get('/tasks');
      set({ tasks: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },
  addTask: async (title) => {
    try {
      const res = await api.post('/tasks', { title });
      set({ tasks: [...get().tasks, res.data] });
    } catch (error) {}
  },
  updateTask: async (id, updates) => {
    try {
      const res = await api.patch(`/tasks/${id}`, updates);
      set({ tasks: get().tasks.map(t => t._id === id ? res.data : t) });
    } catch (error) {}
  },
  deleteTask: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      set({ tasks: get().tasks.filter(t => t._id !== id) });
    } catch (error) {}
  }
}));
