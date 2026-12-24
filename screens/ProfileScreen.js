import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/ui/AppButton';
import colors from '../constants/colors';
import { useAuthStore } from '../store/useAuthStore';
import { useSoundStore } from '../store/useSoundStore';

export default function ProfileScreen() {
  const email = useAuthStore((state) => state.user?.email);
  const favorites = useSoundStore((state) => state.favoriteIds.length);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Профиль</Text>
      <Text style={styles.text}>{email}</Text>
      <Text style={styles.text}>В избранном: {favorites}</Text>
      <AppButton title="Выйти" variant="danger" onPress={() => useAuthStore.getState().signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12, backgroundColor: colors.BACKGROUND },
  title: { color: colors.TEXT, fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  text: { color: colors.TEXT, textAlign: 'center' },
});
