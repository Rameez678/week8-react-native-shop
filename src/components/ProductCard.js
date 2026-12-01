// Custom component: shows one product.
// Props: item (the product), onPress (open details), onAdd (add to cart)
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import AppButton from './AppButton';

export default function ProductCard({ item, onPress, onAdd }) {
  return (
    <View style={styles.card}>
      <Pressable onPress={onPress}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
        <View style={styles.info}>
          <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>£{Number(item.price).toFixed(2)}</Text>
        </View>
      </Pressable>

      {onAdd ? <AppButton title="Add to Cart" onPress={onAdd} style={styles.button} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  image: { width: '100%', height: 140, backgroundColor: '#fafafa' },
  info: { padding: 10 },
  title: { fontSize: 14, fontWeight: '600' },
  price: { marginTop: 6, fontSize: 16, fontWeight: '700' },
  button: { margin: 10, marginTop: 0 },
});
