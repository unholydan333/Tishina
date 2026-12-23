import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/ui/AppButton';
import colors from '../constants/colors';
import { supabase } from '../lib/supabase';
import { useSoundStore } from '../store/useSoundStore';

export default function ProfileScreen() {
  const [email, setEmail] = useState('');
  const favorites = useSoundStore((state) => state.favoriteIds.length);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? ''));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Профиль</Text>
      <Text style={styles.text}>{email}</Text>
      <Text style={styles.text}>В избранном: {favorites}</Text>
      <AppButton title="Выйти" variant="danger" onPress={() => supabase.auth.signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12, backgroundColor: colors.BACKGROUND },
  title: { color: colors.TEXT, fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  text: { color: colors.TEXT, textAlign: 'center' },
});
