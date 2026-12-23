import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import colors from '../constants/colors';
import { supabase } from '../lib/supabase';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isNew, setIsNew] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const submit = async () => {
    if (!email.includes('@') || password.length < 6) {
      setMessage('Введите email и пароль не короче 6 символов');
      return;
    }
    setBusy(true);
    setMessage('');
    const credentials = { email: email.trim(), password };
    const { data, error } = isNew
      ? await supabase.auth.signUp(credentials)
      : await supabase.auth.signInWithPassword(credentials);
    setBusy(false);
    if (error) setMessage(error.message);
    else if (!data.session) setMessage('Подтвердите email по ссылке из письма');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Звуки для сна</Text>
      <AppInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <AppInput label="Пароль" value={password} onChangeText={setPassword} isPassword />
      {!!message && <Text style={styles.message}>{message}</Text>}
      <AppButton title={isNew ? 'Зарегистрироваться' : 'Войти'} onPress={submit} loading={busy} />
      <AppButton title={isNew ? 'У меня есть аккаунт' : 'Создать аккаунт'} variant="outline" onPress={() => setIsNew(!isNew)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12, backgroundColor: colors.BACKGROUND },
  title: { color: colors.TEXT, fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  message: { color: colors.ACCENT, textAlign: 'center' },
});
