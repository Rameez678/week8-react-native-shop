// ============================================================
// LESSON: Creating our own custom components
// ------------------------------------------------------------
// Instead of styling every <Button> again and again, we build
// ONE button and reuse it everywhere. We control it with PROPS:
//   title    -> text shown on the button
//   onPress  -> function to run when tapped
//   variant  -> 'primary' | 'secondary' | 'danger'  (default 'primary')
//   disabled -> greys the button out
//   loading  -> shows a spinner instead of the text
//   style    -> extra styles from the parent
// ============================================================
import React from 'react';
import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';

const COLORS = {
  primary: '#2563eb',
  secondary: '#e5e7eb',
  danger: '#dc2626',
};

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) {
  const textColor = variant === 'secondary' ? '#111827' : '#ffffff';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      // "pressed" is true while the finger is down -> fade the button
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: COLORS[variant] },
        (pressed || disabled) && { opacity: 0.6 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: 16, fontWeight: '600' },
});
