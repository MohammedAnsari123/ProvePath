import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      needsOnboarding: false,
      setAuth: (user, token, options = {}) =>
        set({
          user,
          token,
          isAuthenticated: true,
          needsOnboarding: Boolean(options.needsOnboarding),
        }),
      completeOnboarding: () => set({ needsOnboarding: false }),
      logout: () =>
        set({ user: null, token: null, isAuthenticated: false, needsOnboarding: false }),
      updateUser: (updates) => set((state) => ({ user: { ...state.user, ...updates } })),
    }),
    { name: 'provepath-auth' }
  )
);

export default useAuthStore;
