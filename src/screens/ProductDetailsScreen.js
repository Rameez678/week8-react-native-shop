// Product details: GET one product by id (route params -> Redux -> axios).
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import AppButton from '../components/AppButton';
import ScreenMessage from '../components/ScreenMessage';

export default function ProductDetailsScreen({ route, navigation }) {
  const { id } = route.params; // sent by navigation.navigate('ProductDetails', { id })
  const dispatch = useDispatch();

  const { selected: product, selectedStatus, selectedError } = useSelector((s) => s.products);
  const isFavorite = useSelector((s) => s.favorites.ids.includes(id));

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [id, dispatch]);

  if (selectedStatus === 'failed') {
    return (
      <ScreenMessage
        title="Could not load product"
        message={selectedError}
        onRetry={() => dispatch(fetchProductById(id))}
      />
    );
  }
  if (!product) {
    return <ScreenMessage loading message="Loading product..." />;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>£{Number(product.price).toFixed(2)}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <View style={styles.buttons}>
        <AppButton title="Add to Cart" onPress={() => dispatch(addToCart({ product }))} />
        <AppButton
          title={isFavorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
          variant="secondary"
          onPress={() => dispatch(toggleFavorite({ id }))}
        />
        <AppButton
          title="⭐ Reviews"
          variant="secondary"
          onPress={() => navigation.navigate('Reviews', { productId: id, title: product.title })}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  image: { width: '100%', height: 260, backgroundColor: '#fafafa', borderRadius: 12 },
  category: { marginTop: 12, color: '#6b7280', textTransform: 'capitalize' },
  title: { marginTop: 4, fontSize: 20, fontWeight: '700' },
  price: { marginTop: 6, fontSize: 18, fontWeight: '700', color: '#2563eb' },
  desc: { marginTop: 10, fontSize: 14, lineHeight: 20 },
  buttons: { marginTop: 16, gap: 10 },
});
