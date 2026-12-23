import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import colors from '../constants/colors';
import { useSceneStore } from '../store/useSceneStore';
import { useSoundStore } from '../store/useSoundStore';

export default function ScenesScreen({ navigation }) {
  const { scenes, isLoading, error, load, save, remove } = useSceneStore();
  const sounds = useSoundStore((state) => state.sounds);
  const loadSounds = useSoundStore((state) => state.loadSounds);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');
  const [minutes, setMinutes] = useState('30');
  const [soundId, setSoundId] = useState(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadSounds();
    load();
  }, [load, loadSounds]);

  const clear = () => {
    setEditId(null);
    setName('');
    setMinutes('30');
    setSoundId(null);
  };

  const submit = async () => {
    const duration = Number(minutes);
    if (!name.trim() || !soundId || !Number.isInteger(duration) || duration < 1 || duration > 600) {
      Alert.alert('Проверьте поля', 'Нужны название, звук и длительность от 1 до 600 минут.');
      return;
    }
    if (await save(editId, { name: name.trim(), sound_id: soundId, duration_minutes: duration })) clear();
  };

  const edit = (scene) => {
    setEditId(scene.id);
    setName(scene.name);
    setMinutes(String(scene.duration_minutes));
    setSoundId(scene.sound_id);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>{editId ? 'Изменить сцену' : 'Новая сцена'}</Text>
      <AppInput label="Название" value={name} onChangeText={setName} />
      <AppInput label="Минуты" value={minutes} onChangeText={setMinutes} keyboardType="number-pad" />
      <View style={styles.row}>
        {sounds.map((sound) => (
          <AppButton key={sound.id} size="sm" title={sound.title}
            variant={soundId === sound.id ? 'primary' : 'outline'} onPress={() => setSoundId(sound.id)} />
        ))}
      </View>
      <AppButton title="Сохранить" onPress={submit} loading={isLoading} />
      {!!editId && <AppButton title="Отмена" variant="secondary" onPress={clear} />}
      {!!error && <Text style={styles.error}>{error}</Text>}

      <Text style={styles.title}>Мои сцены</Text>
      {!scenes.length && <Text style={styles.muted}>Пока нет сцен</Text>}
      {scenes.map((scene) => {
        const sound = sounds.find((item) => item.id === scene.sound_id);
        return (
          <View key={scene.id} style={styles.card}>
            <Text style={styles.name}>{scene.name}</Text>
            <Text style={styles.muted}>{sound?.title} · {scene.duration_minutes} мин</Text>
            <View style={styles.row}>
              <AppButton size="sm" title="Запустить" onPress={() => navigation.navigate('Timer', {
                title: scene.name, durationMinutes: scene.duration_minutes,
              })} />
              <AppButton size="sm" title="Изменить" variant="secondary" onPress={() => edit(scene)} />
              <AppButton size="sm" title="Удалить" variant="danger" onPress={() => Alert.alert('Удалить сцену?', scene.name, [
                { text: 'Отмена', style: 'cancel' },
                { text: 'Удалить', style: 'destructive', onPress: () => { remove(scene.id); if (editId === scene.id) clear(); } },
              ])} />
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.BACKGROUND },
  content: { padding: 16, gap: 12 },
  title: { color: colors.TEXT, fontSize: 22, fontWeight: 'bold' },
  name: { color: colors.TEXT, fontSize: 17, fontWeight: '600' },
  muted: { color: colors.TEXT_MUTED },
  error: { color: colors.ERROR },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  card: { backgroundColor: colors.SURFACE, borderRadius: 12, padding: 14, gap: 8 },
});
