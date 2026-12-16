/**
 * TASK 5 (part 2): Product details screen.
 * Registered as the "StarterProductDetails" route. Read the id from route params.
 */
import { useRoute, type RouteProp } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import type { RootStackParamList } from '../../navigation/types';
// import { getProductById } from '../../services/productService';

// TODO: Fetch the product by id (loading + error states) and show image, title, brand,
//       price, rating, category, stock and description.

export default function ProductDetailsStarter() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'StarterProductDetails'>>();

  return (
    <View style={styles.container}>
      <Text variant="titleMedium">{`Product details for id ${params.productId}: start coding here`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
