import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function SoundDetailsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ночной дождь</Text>
      <Text style={styles.description}>Звук дождя для спокойного сна</Text>

      <Button title="Назад" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F5F2',
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 15 },
  description: { fontSize: 16, marginBottom: 20 },
});