/**
 * DRILL: Redux Toolkit cart: part 2, the screen   (Medium · 30 min)
 * Grade it with:  npm run test:starter -- reduxCart
 *
 * 1. Implement ./cartSlice.ts (reducers + selectors).
 * 2. Wrap the screen in <Provider store={...}> (create the store once with useState(createCartStore)).
 * 3. Catalogue: one "Add" button per product (accessibilityLabel "Add <title>").
 * 4. Cart: "<title> × <qty>" rows with "Increase <title>" / "Decrease <title>" buttons,
 *    "Items in cart: <n>", "Total: $<x.xx>", "Clear cart" and "Your cart is empty".
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { CART_CATALOG } from '../../data/catalog';
// import { Provider, useDispatch, useSelector } from 'react-redux';
// import { addItem, createCartStore, ... } from './cartSlice';

export default function ReduxCartStarter() {
  return (
    <View style={styles.container}>
      <Text variant="titleMedium">Redux cart: start coding here</Text>
      {CART_CATALOG.map((product) => (
        <Text key={product.id}>{product.title}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
});
