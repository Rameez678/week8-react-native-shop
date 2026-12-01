// ============================================================
// Custom component: a TextInput with a label and an error message.
// ------------------------------------------------------------
// "...rest" collects every other prop (keyboardType, multiline,
// value, onChangeText, placeholder...) and passes it straight to
// the real <TextInput>. So this works exactly like TextInput, but
// with a label and red error text built in.
// ============================================================
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function AppTextInput({ label, error, style, ...rest }) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TextInput
        style={[styles.input, error && styles.inputError, style]}
        placeholderTextColor="#9ca3af"
        {...rest}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, color: '#374151' },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  inputError: { borderColor: '#dc2626' },
  error: { color: '#dc2626', marginTop: 4, fontSize: 13 },
});
