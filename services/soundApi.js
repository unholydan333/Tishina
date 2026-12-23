import { supabase, run } from '../lib/supabase';

const toSound = ({ extra, category_group, duration_minutes, ...row }) => ({
  ...extra,
  ...row,
  categoryGroup: category_group,
  durationMinutes: duration_minutes,
});

export const soundApi = {
  getAll: async () => (await run(supabase.from('sounds').select('*').order('id'))).map(toSound),
  getById: async (id) => toSound(await run(supabase.from('sounds').select('*').eq('id', id).single())),
};
