// ============================================================
// Navigation map (nested navigators)
// ------------------------------------------------------------
// RootStack (Stack)
//   ├── Main (Drawer)
//   │     ├── Home
//   │     └── Shop (Bottom Tabs)
//   │           ├── Products
//   │           ├── Cart
//   │           └── Favorites
//   ├── ProductDetails   <- opens ON TOP of everything, with a back arrow
//   ├── Reviews          <- CRUD saved with AsyncStorage
//   └── Checkout         <- form + validation + POST request
//
// Because the detail screens live in the ROOT stack, any screen
// can open them with: navigation.navigate('ProductDetails', { id })
// ============================================================
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './DrawerNavigator';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import ReviewsScreen from '../screens/ReviewsScreen';
import CheckoutScreen from '../screens/CheckoutScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={DrawerNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{ title: 'Details' }} />
      <Stack.Screen name="Reviews" component={ReviewsScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
    </Stack.Navigator>
  );
}
