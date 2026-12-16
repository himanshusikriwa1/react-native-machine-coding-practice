import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Divider, IconButton, Text } from 'react-native-paper';
import { Provider, useDispatch, useSelector } from 'react-redux';

import { CART_CATALOG } from '../../../data/catalog';
import { spacing } from '../../../theme';
import { formatCurrency } from '../../../utils/format';
import {
  addItem,
  clearCart,
  createCartStore,
  decrementItem,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  type CartDispatch,
  type CartRootState,
} from './cartSlice';

// Typed hooks: the usual Redux Toolkit pattern.
const useCartDispatch = useDispatch.withTypes<CartDispatch>();
const useCartSelector = useSelector.withTypes<CartRootState>();

function CartScreen() {
  const dispatch = useCartDispatch();
  const items = useCartSelector(selectCartItems);
  const count = useCartSelector(selectCartCount);
  const total = useCartSelector(selectCartTotal);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="titleMedium">Catalogue</Text>
      {CART_CATALOG.map((product) => (
        <View key={product.id} style={styles.row}>
          <Text style={styles.flex}>{`${product.title} · ${formatCurrency(product.price)}`}</Text>
          <Button mode="outlined" accessibilityLabel={`Add ${product.title}`} onPress={() => dispatch(addItem(product))}>
            Add
          </Button>
        </View>
      ))}

      <Card mode="contained" style={styles.cart}>
        <Card.Title title={`Items in cart: ${count}`} />
        <Card.Content>
          {items.length === 0 ? <Text>Your cart is empty</Text> : null}
          {items.map((item) => (
            <View key={item.id} style={styles.row}>
              <Text style={styles.flex}>{`${item.title} × ${item.quantity}`}</Text>
              <IconButton
                icon="minus"
                accessibilityLabel={`Decrease ${item.title}`}
                onPress={() => dispatch(decrementItem(item.id))}
              />
              <IconButton icon="plus" accessibilityLabel={`Increase ${item.title}`} onPress={() => dispatch(addItem(item))} />
            </View>
          ))}
          <Divider style={styles.divider} />
          <Text variant="titleMedium">{`Total: ${formatCurrency(total)}`}</Text>
        </Card.Content>
        <Card.Actions>
          <Button onPress={() => dispatch(clearCart())} disabled={items.length === 0}>
            Clear cart
          </Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
}

export default function ReduxCartSolution() {
  // Lazy initial state: create the store once, not on every render.
  const [store] = useState(createCartStore);
  return (
    <Provider store={store}>
      <CartScreen />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center' },
  flex: { flex: 1 },
  cart: { marginTop: spacing.lg },
  divider: { marginVertical: spacing.sm },
});
