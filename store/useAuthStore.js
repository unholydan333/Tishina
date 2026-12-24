import { create } from 'zustand';
import { account, ID } from '../lib/appwrite';

export const useAuthStore = create((set) => ({
  user: undefined, // undefined — сессия ещё проверяется

  check: async () => {
    try {
      set({ user: await account.get() });
    } catch {
      set({ user: null });
    }
  },

  signIn: async (email, password, isNew) => {
    if (isNew) await account.create({ userId: ID.unique(), email, password });
    await account.createEmailPasswordSession({ email, password });
    set({ user: await account.get() });
  },

  signOut: async () => {
    try {
      await account.deleteSession({ sessionId: 'current' });
    } finally {
      set({ user: null });
    }
  },
}));
