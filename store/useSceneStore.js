import { create } from 'zustand';
import { supabase, run } from '../lib/supabase';

export const useSceneStore = create((set, get) => {
  const request = async (action) => {
    set({ isLoading: true, error: null });
    try {
      await action();
      const scenes = await run(supabase.from('scenes').select('*').order('created_at', { ascending: false }));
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
    save: (id, fields) => request(() => run(
      id ? supabase.from('scenes').update(fields).eq('id', id) : supabase.from('scenes').insert(fields)
    )),
    remove: (id) => request(() => run(supabase.from('scenes').delete().eq('id', id))),
    reset: () => set({ scenes: [], error: null }),
  };
});
