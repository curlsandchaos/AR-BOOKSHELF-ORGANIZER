import { create } from 'zustand';
import auth from '@react-native-firebase/auth';
import type { User } from '../utils/types';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  init: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,

  init: () => {
    auth().onAuthStateChanged((fbUser) => {
      if (fbUser) {
        set({
          user: {
            uid: fbUser.uid,
            email: fbUser.email ?? '',
            displayName: fbUser.displayName ?? 'Reader',
          },
        });
      } else {
        set({ user: null });
      }
    });
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      await auth().signInWithEmailAndPassword(email, password);
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  register: async (name, email, password) => {
    set({ loading: true, error: null });
    try {
      const { user: fbUser } = await auth().createUserWithEmailAndPassword(email, password);
      await fbUser.updateProfile({ displayName: name });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    await auth().signOut();
    set({ user: null });
  },
}));
