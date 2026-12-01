// ============================================================
// Products: data from a REST API (via Redux) + user input
// ------------------------------------------------------------
// - On first load we dispatch fetchProducts() (axios GET).
// - A search box (TextInput) filters by title as you type.
// - Category chips (Pressable) filter by category.
// - Pull down to refresh (RefreshControl).
// ============================================================
import React, { useEffect, useState } from 'react';
import { View, FlatList, ScrollView, RefreshControl, Text, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import ProductCard from '../components/ProductCard';
import AppTextInput from '../components/AppTextInput';
import Chip from '../components/Chip';
import ScreenMessage from '../components/ScreenMessage';
import useNumColumns from '../hooks/useNumColumns';

export default function ProductsScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const numColumns = useNumColumns();

  // local state = only this screen needs it
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  // build the category list from the products, e.g. ['all', "men's clothing", ...]
  const categories = ['all', ...new Set(items.map((p) => p.category))];

  // filter by search text AND category
  const visibleProducts = items.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = category === 'all' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  // ---- loading / error states ----
  if (status === 'loading' && items.length === 0) {
    return <ScreenMessage loading message="Loading products..." />;
  }
  if (status === 'failed' && items.length === 0) {
    return (
      <ScreenMessage
        title="Could not load products"
        message={error}
        onRetry={() => dispatch(fetchProducts())}
      />
    );
  }

  return (
    <FlatList
      data={visibleProducts}
      key={numColumns} // FlatList must re-mount when columns change
      numColumns={numColumns}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      columnWrapperStyle={numColumns > 1 ? styles.row : undefined}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View>
          <AppTextInput
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
            clearButtonMode="while-editing"
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((c) => (
              <Chip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
            ))}
          </ScrollView>
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>No products match your search.</Text>}
      renderItem={({ item }) => (
        <View style={styles.cell}>
          <ProductCard
            item={item}
            onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
            onAdd={() => dispatch(addToCart({ product: item }))}
          />
        </View>
      )}
      refreshControl={
        <RefreshControl refreshing={status === 'loading'} onRefresh={() => dispatch(fetchProducts())} />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 12, gap: 12, paddingBottom: 24 },
  row: { gap: 12 },
  cell: { flex: 1 },
  empty: { textAlign: 'center', marginTop: 24, color: '#6b7280' },
});
