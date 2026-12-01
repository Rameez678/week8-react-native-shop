// Cart: READ from Redux with selectors, CHANGE it with dispatch.
import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
  selectCartItems,
  selectCartTotal,
} from '../store/cartSlice';
import AppButton from '../components/AppButton';

export default function CartScreen({ navigation }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const rows = Object.values(cartItems); // object -> array for FlatList

  return (
    <View style={styles.container}>
      <FlatList
        data={rows}
        keyExtractor={(row) => String(row.product.id)}
        ListEmptyComponent={<Text style={styles.empty}>Your cart is empty.</Text>}
        renderItem={({ item: row }) => (
          <View style={styles.row}>
            <Image source={{ uri: row.product.image }} style={styles.image} resizeMode="contain" />
            <View style={{ flex: 1 }}>
              <Text numberOfLines={2} style={styles.title}>{row.product.title}</Text>
              <Text>£{(row.product.price * row.qty).toFixed(2)}</Text>

              <View style={styles.qtyRow}>
                <AppButton title="−" variant="secondary" onPress={() => dispatch(decreaseQty({ id: row.product.id }))} style={styles.qtyBtn} />
                <Text style={styles.qty}>{row.qty}</Text>
                <AppButton title="+" variant="secondary" onPress={() => dispatch(increaseQty({ id: row.product.id }))} style={styles.qtyBtn} />
                <AppButton title="Remove" variant="danger" onPress={() => dispatch(removeFromCart({ id: row.product.id }))} style={styles.removeBtn} />
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.total}>Total: £{total.toFixed(2)}</Text>
        <AppButton title="Checkout" disabled={rows.length === 0} onPress={() => navigation.navigate('Checkout')} />
        <AppButton title="Clear Cart" variant="secondary" disabled={rows.length === 0} onPress={() => dispatch(clearCart())} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  empty: { textAlign: 'center', marginTop: 24, color: '#6b7280' },
  row: { flexDirection: 'row', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  image: { width: 60, height: 60 },
  title: { fontWeight: '700', marginBottom: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  qtyBtn: { paddingVertical: 6, paddingHorizontal: 12 },
  qty: { fontSize: 16, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  removeBtn: { paddingVertical: 6, marginLeft: 'auto' },
  footer: { paddingTop: 12, gap: 8 },
  total: { fontSize: 20, fontWeight: '800', marginBottom: 4 },
});
