// Custom component: a small selectable "pill".
// Used for category filters and delivery options (like a radio button).
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function Chip({ label, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
    marginRight: 8,
    marginBottom: 8,
  },
  selected: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  text: { color: '#374151', textTransform: 'capitalize' },
  selectedText: { color: '#fff', fontWeight: '600' },
});
