/**
 * TASK 5: Product Listing + Details   (Medium · 60 min)
 * Full brief: open the task in the app, or src/interview/questions/productListing.ts
 *
 * API already available:
 *   getProducts(signal?): Promise<Product[]>               from services/productService
 *   getProductById(id, signal?): Promise<Product>          (use it in ProductDetailsStarter.tsx)
 *
 * Navigation: the "StarterProductDetails" route renders YOUR ProductDetailsStarter.tsx:
 *   navigation.navigate('StarterProductDetails', { productId: product.id })
 *
 * Grade it with:  npm run test:starter -- productListing
 */
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import type { RootNavigation } from '../../navigation/types';
// import { getProducts } from '../../services/productService';
// import type { Product } from '../../types';

// TODO 1: Fetch products on mount with loading / error ("Retry") states.
// TODO 2: Render them in a FlatList (2 columns is a nice touch): title, category, price, rating.
// TODO 3: Search by title (placeholder "Search products").
// TODO 4: Category chips ("All" + each category, accessibilityLabel "Category <name>") to filter.
// TODO 5: Sort buttons labelled "Sort by price: low to high" / "Sort by price: high to low".
// TODO 6: Tapping a product opens the details screen.

export default function ProductListStarter() {
  const navigation = useNavigation<RootNavigation>();

  return (
    <View style={styles.container}>
      <Text variant="titleMedium">Product listing: start coding here</Text>
      <Button mode="outlined" onPress={() => navigation.navigate('StarterProductDetails', { productId: 1 })}>
        Try navigation (product 1)
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
});
