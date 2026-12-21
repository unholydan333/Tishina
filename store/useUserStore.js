import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialProfile = {
  id: 'guest',
  name: 'Гость',
  email: '',
  avatar: null,
};

export const useUserStore = create(
  persist(
    (set) => ({
      profile: initialProfile,
      isAuthenticated: false,
      updateProfile: async (fields) => {
        await new Promise((resolve) => setTimeout(resolve, 250));
        set((state) => ({ profile: { ...state.profile, ...fields } }));
      },
      signIn: async ({ name, email }) => {
        await new Promise((resolve) => setTimeout(resolve, 350));
        set({
          profile: { id: 'local-user', name: name || 'Пользователь', email: email || '', avatar: null },
          isAuthenticated: true,
        });
      },
      signOut: async () => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        set({ profile: initialProfile, isAuthenticated: false });
      },
    }),
    {
      name: 'tishe-user-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        profile: state.profile,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
