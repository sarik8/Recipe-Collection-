import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { login as loginRequest } from '../services/authService';
import type { AuthUser } from '../types/auth';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  expiresAt: number | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      expiresAt: null,

      login: async (username, password) => {
        const session = await loginRequest(username, password);
        set({ token: session.token, user: session.user, expiresAt: session.expiresAt });
      },

      logout: () => set({ token: null, user: null, expiresAt: null }),
    }),
    {
      name: 'recipe-auth',
      // sessionStorage is cleared when the tab closes 
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        expiresAt: state.expiresAt,
      }),
    },
  ),
);

// A token counts only if it exists and has not expired
export const selectIsAuthenticated = (state: {
  token: string | null;
  expiresAt: number | null;
}): boolean => state.token !== null && state.expiresAt !== null && state.expiresAt > Date.now();