// ============================================================
// LESSONS: Types of user input + Handling & validating input
// ------------------------------------------------------------
// Input types used on this screen:
//   TextInput (normal)          -> name
//   TextInput keyboardType email -> email
//   TextInput keyboardType phone -> phone
//   TextInput multiline         -> address
//   Chip (Pressable)            -> delivery option (pick one)
//   Switch                      -> gift wrap on/off
//   Pressable checkbox          -> accept terms
//
// How the form works:
//   1. All values live in ONE state object: values
//   2. handleChange(field, value) updates one field
//   3. On submit we run validateCheckout(values)
//   4. If there are errors -> show them under each input
//   5. If valid -> send a POST request with axios
// ============================================================
import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AppTextInput from '../components/AppTextInput';
import AppButton from '../components/AppButton';
import Chip from '../components/Chip';
import { validateCheckout } from '../utils/validation';
import { createOrderApi } from '../api/client';
import { selectCartItems, selectCartTotal, clearCart } from '../store/cartSlice';

const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard (Free)', price: 0 },
  { id: 'express', label: 'Express (£4.99)', price: 4.99 },
];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  address: '',
  delivery: 'standard',
  giftWrap: false,
  acceptedTerms: false,
};

export default function CheckoutScreen({ navigation }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [triedSubmit, setTriedSubmit] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState('');
  const [orderId, setOrderId] = useState(null);

  const deliveryPrice = DELIVERY_OPTIONS.find((d) => d.id === values.delivery).price;
  const giftWrapPrice = values.giftWrap ? 2 : 0;
  const grandTotal = cartTotal + deliveryPrice + giftWrapPrice;

  // update one field; after the first submit, re-check errors live
  const handleChange = (field, value) => {
    const newValues = { ...values, [field]: value };
    setValues(newValues);
    if (triedSubmit) setErrors(validateCheckout(newValues));
  };

  const handleSubmit = async () => {
    setTriedSubmit(true);
    const foundErrors = validateCheckout(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return; // stop: form is invalid

    try {
      setSending(true);
      setServerError('');
      // POST request with axios
      const result = await createOrderApi({
        userId: 1,
        date: new Date().toISOString(),
        products: Object.values(cartItems).map((row) => ({
          productId: row.product.id,
          quantity: row.qty,
        })),
      });
      dispatch(clearCart());
      setOrderId(result.id);
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  // ---- success screen ----
  if (orderId) {
    return (
      <View style={styles.success}>
        <Text style={styles.successTitle}>🎉 Order placed!</Text>
        <Text style={styles.successText}>Thank you {values.name}. Your order number is #{orderId}.</Text>
        <AppButton title="Back to Shop" onPress={() => navigation.navigate('Main', { screen: 'Shop' })} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Your details</Text>

        <AppTextInput
          label="Full name"
          placeholder="Jane Doe"
          value={values.name}
          onChangeText={(text) => handleChange('name', text)}
          autoCapitalize="words"
          error={errors.name}
        />
        <AppTextInput
          label="Email"
          placeholder="jane@example.com"
          value={values.email}
          onChangeText={(text) => handleChange('email', text)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          error={errors.email}
        />
        <AppTextInput
          label="Phone"
          placeholder="07123 456789"
          value={values.phone}
          onChangeText={(text) => handleChange('phone', text)}
          keyboardType="phone-pad"
          error={errors.phone}
        />
        <AppTextInput
          label="Address"
          placeholder="House number, street, city, postcode"
          value={values.address}
          onChangeText={(text) => handleChange('address', text)}
          multiline
          numberOfLines={3}
          style={{ minHeight: 80, textAlignVertical: 'top' }}
          error={errors.address}
        />

        <Text style={styles.heading}>Delivery</Text>
        <View style={styles.chipRow}>
          {DELIVERY_OPTIONS.map((option) => (
            <Chip
              key={option.id}
              label={option.label}
              selected={values.delivery === option.id}
              onPress={() => handleChange('delivery', option.id)}
            />
          ))}
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Gift wrap (+£2.00)</Text>
          <Switch value={values.giftWrap} onValueChange={(on) => handleChange('giftWrap', on)} />
        </View>

        <Pressable style={styles.checkboxRow} onPress={() => handleChange('acceptedTerms', !values.acceptedTerms)}>
          <Text style={styles.checkbox}>{values.acceptedTerms ? '☑' : '☐'}</Text>
          <Text>I accept the terms and conditions</Text>
        </Pressable>
        {errors.acceptedTerms ? <Text style={styles.error}>{errors.acceptedTerms}</Text> : null}

        <View style={styles.summary}>
          <Text>Items: £{cartTotal.toFixed(2)}</Text>
          <Text>Delivery: £{deliveryPrice.toFixed(2)}</Text>
          {values.giftWrap ? <Text>Gift wrap: £2.00</Text> : null}
          <Text style={styles.total}>Total: £{grandTotal.toFixed(2)}</Text>
        </View>

        {serverError ? <Text style={styles.error}>{serverError}</Text> : null}

        <AppButton title="Place Order" onPress={handleSubmit} loading={sending} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 10, marginTop: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 10 },
  switchLabel: { fontSize: 16 },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  checkbox: { fontSize: 22 },
  error: { color: '#dc2626', marginTop: 4, marginBottom: 8 },
  summary: { marginVertical: 16, padding: 12, backgroundColor: '#f3f4f6', borderRadius: 10, gap: 4 },
  total: { fontSize: 18, fontWeight: '800', marginTop: 4 },
  success: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  successTitle: { fontSize: 28, fontWeight: '800', textAlign: 'center' },
  successText: { fontSize: 16, textAlign: 'center', marginBottom: 12 },
});
