import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserInfo {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  token: string;
}

interface AuthState {
  userInfo: UserInfo | null;
  setCredentials: (user: UserInfo) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      userInfo: null,
      setCredentials: (user) => set({ userInfo: user }),
      logout: () => set({ userInfo: null }),
    }),
    {
      name: 'nexshop-auth-storage',
    }
  )
);
