// Custom component for the 3 states every network screen has:
//   loading -> spinner
//   error   -> message + "Try again" button
//   empty   -> just a message
import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import AppButton from './AppButton';

export default function ScreenMessage({ loading, title, message, onRetry }) {
  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" /> : null}
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {onRetry ? <AppButton title="Try again" onPress={onRetry} style={styles.button} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 18, fontWeight: '700', marginTop: 12, textAlign: 'center' },
  message: { fontSize: 15, color: '#6b7280', marginTop: 6, textAlign: 'center' },
  button: { marginTop: 16, minWidth: 140 },
});
