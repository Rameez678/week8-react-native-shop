// Favorites: combine two parts of the Redux store (favorite ids + products).
import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { addToCart } from '../store/cartSlice';

export default function FavoritesScreen({ navigation }) {
  const dispatch = useDispatch();
  const ids = useSelector((s) => s.favorites.ids);
  const products = useSelector((s) => s.products.items);
  const favorites = products.filter((p) => ids.includes(p.id));

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <Text style={styles.empty}>No favorites yet. Open a product and tap ♡ Add to Favorites.</Text>
      }
      renderItem={({ item }) => (
        <View>
          <ProductCard
            item={item}
            onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
            onAdd={() => dispatch(addToCart({ product: item }))}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 12, gap: 12 },
  empty: { textAlign: 'center', marginTop: 24, color: '#6b7280', paddingHorizontal: 24 },
});
