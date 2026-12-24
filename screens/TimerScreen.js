import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/ui/AppButton';
import { usePlayerStore } from '../store/usePlayerStore';
import colors from '../constants/colors';

export default function TimerScreen({ route }) {
  const { title, durationMinutes = 30 } = route.params ?? {};
  const total = durationMinutes * 60;
  const [left, setLeft] = useState(total);
  const [endAt, setEndAt] = useState(null);

  useEffect(() => {
    setEndAt(null);
    setLeft(total);
  }, [route.params, total]);

  useEffect(() => {
    if (!endAt) return undefined;
    const id = setInterval(() => {
      const rest = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setLeft(rest);
      if (!rest) {
        setEndAt(null);
        usePlayerStore.getState().stop(); // таймер сна выключает звук
      }
    }, 500);
    return () => clearInterval(id);
  }, [endAt]);

  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{title ?? 'Таймер сна'}</Text>
      <Text style={styles.time}>{time}</Text>
      <AppButton title={endAt ? 'Пауза' : 'Старт'} disabled={!left}
        onPress={() => setEndAt(endAt ? null : Date.now() + left * 1000)} />
      <AppButton title="Сбросить" variant="outline" onPress={() => { setEndAt(null); setLeft(total); }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12, backgroundColor: colors.BACKGROUND },
  text: { color: colors.TEXT, fontSize: 20, textAlign: 'center' },
  time: { color: colors.ACCENT, fontSize: 64, textAlign: 'center' },
});
