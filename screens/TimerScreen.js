import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TimerScreen({ route }) {
  const { title, durationMinutes } = route.params ?? {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Таймер</Text>
      <Text>
        {title ? `${title}: ${durationMinutes} мин` : 'Звук не выбран'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F5F2',
  },
  title: { fontSize: 28, fontWeight: 'bold' },
});