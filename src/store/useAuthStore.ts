import { create } from 'zustand';
import type { User } from '../services/authService';
import { MockAuthService } from '../services/authService';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null, // start logged out
  loading: false,
  error: null,
  login: async (email, pass) => {
    set({ loading: true, error: null });
    try {
      const { user } = await MockAuthService.signInWithEmailAndPassword(email, pass);
      set({ user, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Failed to login", loading: false });
    }
  },
  logout: async () => {
    set({ loading: true });
    await MockAuthService.signOut();
    set({ user: null, loading: false });
  },
  clearError: () => set({ error: null })
}));
