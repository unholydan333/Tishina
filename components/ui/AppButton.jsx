import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import colors from '../../constants/colors';

const VARIANTS = {
  primary: {
    backgroundColor: colors.PRIMARY,
    borderColor: colors.PRIMARY,
    textColor: colors.WHITE,
  },
  secondary: {
    backgroundColor: colors.SURFACE_2,
    borderColor: colors.SURFACE_2,
    textColor: colors.WHITE,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: colors.PRIMARY,
    textColor: colors.ACCENT,
  },
  danger: {
    backgroundColor: colors.ERROR,
    borderColor: colors.ERROR,
    textColor: colors.WHITE,
  },
};

const SIZES = {
  sm: { minHeight: 40, paddingHorizontal: 14, fontSize: 13 },
  md: { minHeight: 48, paddingHorizontal: 18, fontSize: 15 },
  lg: { minHeight: 56, paddingHorizontal: 22, fontSize: 16 },
};

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  style,
}) {
  const palette = VARIANTS[variant] || VARIANTS.primary;
  const dimensions = SIZES[size] || SIZES.md;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          minHeight: dimensions.minHeight,
          paddingHorizontal: dimensions.paddingHorizontal,
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
          opacity: disabled ? 0.5 : pressed && !loading ? 0.82 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.textColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
          <Text
            style={[
              styles.text,
              { color: palette.textColor, fontSize: dimensions.fontSize },
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { marginRight: 8 },
  text: { fontWeight: '600' },
});
