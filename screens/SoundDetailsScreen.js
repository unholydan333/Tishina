import React, { useEffect } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePlayerStore } from '../store/usePlayerStore';
import colors from '../constants/colors';
import { useSoundStore } from '../store/useSoundStore';

export default function SoundDetailsScreen({ route, navigation }) {
  const soundId = route?.params?.soundId ?? route?.params?.sound?.id;
  const storedSound = useSoundStore((state) => state.sounds.find((item) => item.id === soundId));
  const loadSoundById = useSoundStore((state) => state.loadSoundById);
  const favorite = useSoundStore((state) => state.favoriteIds.includes(soundId));
  const toggleFavorite = useSoundStore((state) => state.toggleFavorite);
  const sound = storedSound || route?.params?.sound;

  useEffect(() => {
    // Свежие данные с сервера; при ошибке остаётся сохранённая копия.
    if (soundId) loadSoundById(soundId).catch(() => {});
  }, [soundId, loadSoundById]);

  const { playingId, volume, play, stop, setVolume } = usePlayerStore();
  const playing = playingId === soundId;

  if (!sound) {
    return (
      <View style={styles.screen}>
        <Pressable style={styles.back} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.TEXT} />
        </Pressable>
        <Text style={styles.title}>Звук не найден</Text>
        <Text style={styles.description}>Вернитесь в каталог и выберите звук ещё раз.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.art}>
        <View style={styles.moonGlow}>
          <Ionicons name={sound.icon || 'musical-notes-outline'} size={64} color={colors.ACCENT} />
        </View>
      </View>

      <Text style={styles.category}>{sound.category || 'ЗВУК ДЛЯ СНА'}</Text>
      <Text style={styles.title}>{sound.title}</Text>
      <Text style={styles.description}>
        {sound.description || sound.subtitle || 'Звуковая атмосфера для спокойного отдыха и сна.'}
      </Text>

      <View style={styles.volumeHeading}>
        <Text style={styles.volumeLabel}>Громкость</Text>
        <Text style={styles.volumeValue}>{volume}%</Text>
      </View>
      <View style={styles.volumeTrack}>
        <View style={[styles.volumeFill, { width: `${volume}%` }]} />
      </View>
      <View style={styles.volumeControls}>
        <Pressable onPress={() => setVolume(volume - 10)}>
          <Ionicons name="volume-low" size={20} color={colors.TEXT_MUTED} />
        </Pressable>
        <Pressable onPress={() => setVolume(volume + 10)}>
          <Ionicons name="volume-high" size={20} color={colors.TEXT_MUTED} />
        </Pressable>
      </View>

      <Pressable style={styles.play} onPress={() => (playing ? stop() : play(sound))}>
        <Ionicons name={playing ? 'pause' : 'play'} size={27} color={colors.WHITE} />
      </Pressable>

      <View style={styles.bottomActions}>
        <Pressable style={styles.action} onPress={() => toggleFavorite(soundId)}>
          <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={23} color={favorite ? colors.ACCENT : colors.TEXT_MUTED} />
          <Text style={styles.actionText}>{favorite ? 'В избранном' : 'Избранное'}</Text>
        </Pressable>
        <Pressable style={styles.action} onPress={() =>
          navigation.popTo('Main', {
            screen: 'Timer',
            params: { title: sound.title, durationMinutes: sound.durationMinutes },
          })
        }>
          <Ionicons name="timer-outline" size={23} color={colors.TEXT_MUTED} />
          <Text style={styles.actionText}>Таймер</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.BACKGROUND, paddingHorizontal: 16, paddingTop: 10 },
  header: { height: 48, flexDirection: 'row', alignItems: 'center' },
  back: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.SURFACE, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: colors.TEXT, fontSize: 18, fontWeight: '700', marginLeft: 12 },
  art: { height: 192, borderRadius: 20, backgroundColor: colors.SURFACE, marginTop: 12, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  moonGlow: { width: 150, height: 150, borderRadius: 75, backgroundColor: '#164E63', alignItems: 'center', justifyContent: 'center' },
  category: { color: colors.ACCENT, fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginTop: 22 },
  title: { color: colors.TEXT, fontSize: 28, fontWeight: '800', marginTop: 8 },
  description: { color: colors.TEXT_MUTED, fontSize: 14, lineHeight: 21, marginTop: 8 },
  volumeHeading: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 38 },
  volumeLabel: { color: colors.TEXT, fontSize: 13, fontWeight: '600' },
  volumeValue: { color: colors.TEXT_MUTED, fontSize: 13 },
  volumeTrack: { height: 5, backgroundColor: colors.SURFACE_2, borderRadius: 5, marginTop: 12, overflow: 'hidden' },
  volumeFill: { height: 5, backgroundColor: colors.ACCENT, borderRadius: 5 },
  volumeControls: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  play: { width: 66, height: 66, borderRadius: 33, backgroundColor: colors.PRIMARY, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 24 },
  bottomActions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 28 },
  action: { alignItems: 'center', gap: 7, minWidth: 80 },
  actionText: { color: colors.TEXT_MUTED, fontSize: 11 },
});
