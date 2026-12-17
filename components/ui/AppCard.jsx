import React from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import colors from '../../constants/colors';

export default function AppCard({
  children,
  onPress,
  style,
  contentStyle,
  disabled = false,
}) {
  const Container = onPress ? Pressable : View;

  return (
    <Container
      onPress={onPress}
      disabled={disabled}
      style={
        onPress
          ? ({ pressed }) => [
              styles.card,
              pressed && styles.pressed,
              disabled && styles.disabled,
              style,
            ]
          : [styles.card, disabled && styles.disabled, style]
      }
    >
      <View style={contentStyle}>{children}</View>
    </Container>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.SURFACE,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.BORDER,
    ...Platform.select({
      android: { elevation: 3 },
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.18,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
      },
    }),
  },
  pressed: { opacity: 0.86 },
  disabled: { opacity: 0.5 },
});
