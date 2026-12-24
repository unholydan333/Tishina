import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const loggedFetch = async (url, options) => {
  console.log('-> запрос', url);
  try {
    const response = await fetch(url, options);
    console.log('<- ответ', response.status);
    const text = await response.clone().text();
    console.log('<- тело получено', text.length);
    return response;
  } catch (e) {
    console.log('!! ошибка сети', e.message);
    throw e;
  }
};

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_KEY,
  { auth: { storage: AsyncStorage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } }
);

export async function run(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}
