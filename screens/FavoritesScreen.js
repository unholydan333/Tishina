// Экран избранного, подключённый к общему хранилищу Zustand.
import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSoundStore } from '../store/useSoundStore';
import colors from '../constants/colors';

export default function FavoritesScreen({ navigation }) {
  const sounds = useSoundStore((state) => state.sounds);
  const favoriteIds = useSoundStore((state) => state.favoriteIds);
  const toggleFavorite = useSoundStore((state) => state.toggleFavorite);
  const favorites = sounds.filter((sound) => favoriteIds.includes(sound.id));

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Избранное</Text>
      <Text style={styles.subtitle}>Сохранённые звуки доступны офлайн</Text>
      <ScrollView contentContainerStyle={{ gap: 10, paddingTop: 20 }}>
        {favorites.map((sound) => (
          <View key={sound.id} style={styles.card}>
            <Pressable style={{ flex: 1 }} onPress={() => navigation.navigate('SoundDetails', { soundId: sound.id, sound })}>
              <Text style={styles.cardTitle}>{sound.title}</Text>
              <Text style={styles.muted}>{sound.category} · {sound.durationMinutes} мин</Text>
            </Pressable>
            <Pressable onPress={() => toggleFavorite(sound.id)} hitSlop={10}>
              <Ionicons name="heart" size={23} color={colors.ACCENT} />
            </Pressable>
          </View>
        ))}
        {favorites.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={38} color={colors.ACCENT} />
            <Text style={styles.cardTitle}>Пока здесь пусто</Text>
            <Text style={styles.muted}>Добавьте звуки в избранное на вкладке «Звуки».</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.BACKGROUND, padding: 16, paddingTop: 20 },
  title: { color: colors.TEXT, fontSize: 28, fontWeight: '700' },
  subtitle: { color: colors.TEXT_MUTED, fontSize: 13, marginTop: 6 },
  card: { backgroundColor: colors.SURFACE, borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center' },
  cardTitle: { color: colors.TEXT, fontWeight: '700', fontSize: 15, marginBottom: 5 },
  muted: { color: colors.TEXT_MUTED, fontSize: 12, lineHeight: 18 },
  empty: { alignItems: 'center', gap: 12, marginTop: 100, paddingHorizontal: 24 },
});
