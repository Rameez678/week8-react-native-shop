// Home: a simple landing page that shows navigation between screens.
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import AppButton from '../components/AppButton';
import { selectCartCount } from '../store/cartSlice';

const TOPICS = [
  'Custom components (AppButton, AppTextInput, Chip, ProductCard)',
  'User input: search, filters, forms, switch, checkbox, stars',
  'Input validation with error messages',
  'REST API with Axios (GET + POST)',
  'Reviews: create, read, update, delete (saved on the device)',
  'Redux Toolkit: products, cart and favorites',
  'Drawer, Tabs and Stack navigation',
];

export default function HomeScreen({ navigation }) {
  const cartCount = useSelector(selectCartCount); // reading Redux

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Week 8 Shop 🛍️</Text>
      <Text style={styles.subtitle}>Everything from this week in one small app:</Text>

      {TOPICS.map((topic) => (
        <Text key={topic} style={styles.topic}>• {topic}</Text>
      ))}

      <View style={styles.buttons}>
        <AppButton title="Browse Products" onPress={() => navigation.navigate('Shop', { screen: 'Products' })} />
        <AppButton
          title={`Open Cart (${cartCount})`}
          variant="secondary"
          onPress={() => navigation.navigate('Shop', { screen: 'Cart' })}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#4b5563', marginBottom: 12 },
  topic: { fontSize: 15, marginBottom: 6, color: '#111827' },
  buttons: { marginTop: 20, gap: 10 },
});
