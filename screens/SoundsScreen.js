import React, { useEffect, useMemo, useState } from 'react';
import {
  View, Text, TextInput, Pressable, ScrollView, StyleSheet,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../constants/colors';
import { useSoundStore } from '../store/useSoundStore';

export default function SoundsScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');

  const sounds = useSoundStore((state) => state.sounds);
  const isLoading = useSoundStore((state) => state.isLoading);
  const error = useSoundStore((state) => state.error);
  const loadSounds = useSoundStore((state) => state.loadSounds);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadSounds();
  }, [loadSounds]);

  const categories = useMemo(
    () => ['Все', ...new Set(sounds.map((sound) => sound.category))],
    [sounds]
  );

  const filteredSounds = useMemo(() => sounds.filter((sound) => {
    const matchesQuery = `${sound.title} ${sound.description}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'Все' || sound.category === category;
    return matchesQuery && matchesCategory;
  }), [sounds, query, category]);

  const openSound = (sound) => {
    // id нужен для запроса к API, sound — чтобы сразу показать данные.
    navigation.navigate('SoundDetails', { soundId: sound.id, sound });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={loadSounds} tintColor={colors.ACCENT} />
      }
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <View style={styles.heading}>
          <Text style={styles.title}>Звуки</Text>
          <Text style={styles.subtitle}>Подберите атмосферу для отдыха</Text>
        </View>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.search}>
          <Ionicons name="search" size={19} color={colors.TEXT_MUTED} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Найти звук или сцену"
            placeholderTextColor={colors.TEXT_MUTED}
            style={styles.searchInput}
          />
          {!!query && (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.TEXT_MUTED} />
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.chips}
      >
        {categories.map((item) => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            style={[styles.chip, category === item && styles.chipActive]}
          >
            <Text style={[styles.chipText, category === item && styles.chipTextActive]}>
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Для вашего отдыха</Text>
        <Text style={styles.count}>{filteredSounds.length}</Text>
      </View>

      {isLoading && <ActivityIndicator color={colors.ACCENT} style={styles.status} />}
      {!!error && (
        <Pressable onPress={loadSounds} style={styles.status}>
          <Text style={styles.empty}>{error}. Показаны сохранённые звуки. Нажмите, чтобы повторить.</Text>
        </Pressable>
      )}

      <View style={styles.list}>
        {filteredSounds.map((sound) => (
          <Pressable
            key={sound.id}
            onPress={() => openSound(sound)}
            style={({ pressed }) => [styles.soundCard, pressed && styles.cardPressed]}
          >
            <View style={styles.cover}>
              <Ionicons name={sound.icon} size={27} color={colors.ACCENT} />
            </View>
            <View style={styles.soundInfo}>
              <Text style={styles.soundTitle}>{sound.title}</Text>
              <Text style={styles.soundSubtitle}>{sound.durationMinutes} мин · {sound.categoryGroup}</Text>
            </View>
            <View style={styles.openIcon}>
              <Ionicons name="chevron-forward" size={19} color={colors.TEXT_MUTED} />
            </View>
          </Pressable>
        ))}
        {filteredSounds.length === 0 && (
          <Text style={styles.empty}>Ничего не найдено. Попробуйте другой запрос.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.BACKGROUND },
  content: { paddingTop: 16, paddingBottom: 32 },
  header: { paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { flex: 1 },
  title: { color: colors.TEXT, fontSize: 28, fontWeight: '700' },
  subtitle: { color: colors.TEXT_MUTED, fontSize: 13, marginTop: 5 },
  roundButton: { width: 48, height: 48, borderRadius: 14, backgroundColor: colors.SURFACE, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.BORDER },
  searchRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 22, gap: 8 },
  search: { flex: 1, height: 52, borderRadius: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  searchInput: { flex: 1, color: colors.TEXT, marginLeft: 9, fontSize: 14 },
  filterButton: { width: 48, height: 52, borderRadius: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, alignItems: 'center', justifyContent: 'center' },
  categoryScroll: { flexGrow: 0, marginTop: 20 },
  chips: { paddingHorizontal: 16, paddingBottom: 4, gap: 8 },
  chip: { paddingHorizontal: 14, height: 34, borderRadius: 18, borderWidth: 1, borderColor: colors.BORDER, justifyContent: 'center', backgroundColor: colors.SURFACE },
  chipActive: { backgroundColor: colors.PRIMARY, borderColor: colors.PRIMARY },
  chipText: { color: colors.TEXT_MUTED, fontSize: 12, fontWeight: '600' },
  chipTextActive: { color: colors.WHITE },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 20, marginBottom: 12, gap: 9 },
  sectionTitle: { color: colors.TEXT, fontSize: 18, fontWeight: '700' },
  count: { color: colors.TEXT_MUTED, fontSize: 12 },
  status: { marginHorizontal: 16, marginBottom: 12 },
  list: { paddingHorizontal: 16, gap: 12 },
  soundCard: { minHeight: 88, borderRadius: 16, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, padding: 12, flexDirection: 'row', alignItems: 'center' },
  cardPressed: { opacity: 0.78 },
  cover: { width: 56, height: 56, borderRadius: 12, backgroundColor: colors.SURFACE_2, alignItems: 'center', justifyContent: 'center' },
  soundInfo: { flex: 1, marginLeft: 14 },
  soundTitle: { color: colors.TEXT, fontSize: 15, fontWeight: '700' },
  soundSubtitle: { color: colors.TEXT_MUTED, fontSize: 12, marginTop: 6 },
  openIcon: { paddingLeft: 8 },
  empty: { color: colors.TEXT_MUTED, textAlign: 'center', marginTop: 32, lineHeight: 21 },
});
