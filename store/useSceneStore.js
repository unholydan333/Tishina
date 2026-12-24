import { create } from 'zustand';
import { table, Query } from '../lib/appwrite';

export const useSceneStore = create((set, get) => {
  const request = async (action) => {
    set({ isLoading: true, error: null });
    try {
      await action();
      const scenes = await table('scenes').list([Query.orderDesc('$createdAt')]);
      set({ scenes, isLoading: false });
      return true;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      return false;
    }
  };

  return {
    scenes: [],
    isLoading: false,
    error: null,
    load: () => request(async () => {}),
    save: (id, fields) => request(() => (id ? table('scenes').update(id, fields) : table('scenes').create(fields))),
    remove: (id) => request(() => table('scenes').remove(id)),
    reset: () => set({ scenes: [], error: null }),
  };
});
