import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const STATUS_CONFIG = {
  pending: { title: 'Ожидает', background: '#FEF3C7', text: '#92400E' },
  in_progress: { title: 'В процессе', background: '#CCFBF1', text: '#115E59' },
  completed: { title: 'Завершено', background: '#D1FAE5', text: '#166534' },
  cancelled: { title: 'Отменено', background: '#FEE2E2', text: '#991B1B' },
};

export function getStatusConfig(status) {
  return STATUS_CONFIG[status] || {
    title: 'Неизвестно',
    background: '#E2E8F0',
    text: '#475569',
  };
}

export default function StatusBadge({ status, style, textStyle }) {
  const config = getStatusConfig(status);

  return (
    <View style={[styles.badge, { backgroundColor: config.background }, style]}>
      <Text style={[styles.text, { color: config.text }, textStyle]}>
        {config.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    minHeight: 26,
    paddingHorizontal: 12,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: 12, fontWeight: '700' },
});
