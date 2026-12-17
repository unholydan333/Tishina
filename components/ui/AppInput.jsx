import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../constants/colors';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon,
  isPassword = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  style,
  onFocus,
  onBlur,
  ...restProps
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(isPassword);

  const borderColor = error
    ? colors.ERROR
    : isFocused
      ? colors.PRIMARY
      : colors.BORDER;

  return (
    <View style={[styles.wrapper, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.inputContainer, { borderColor }, multiline && styles.multiline]}>
        {icon ? <View style={styles.leftIcon}>{icon}</View> : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.TEXT_MUTED}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          secureTextEntry={isPassword && secureTextEntry}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, multiline && styles.multilineInput]}
          selectionColor={colors.ACCENT}
          {...restProps}
        />

        {isPassword ? (
          <Pressable
            onPress={() => setSecureTextEntry((current) => !current)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={secureTextEntry ? 'Показать пароль' : 'Скрыть пароль'}
            style={styles.eyeButton}
          >
            <Ionicons
              name={secureTextEntry ? 'eye-off-outline' : 'eye-outline'}
              size={21}
              color={colors.TEXT_MUTED}
            />
          </Pressable>
        ) : null}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '100%' },
  label: {
    color: colors.TEXT,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputContainer: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: colors.SURFACE,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    minHeight: 50,
    color: colors.TEXT,
    fontSize: 15,
    paddingVertical: 10,
  },
  leftIcon: { marginRight: 10 },
  eyeButton: { paddingLeft: 10, paddingVertical: 8 },
  multiline: { alignItems: 'flex-start', paddingTop: 10 },
  multilineInput: { minHeight: 100, textAlignVertical: 'top' },
  error: {
    color: colors.ERROR,
    fontSize: 12,
    marginTop: 6,
  },
});
