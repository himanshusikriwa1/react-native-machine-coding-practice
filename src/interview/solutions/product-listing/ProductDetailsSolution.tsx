import { useRoute, type RouteProp } from '@react-navigation/native';
import { Star } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Chip, Text, useTheme } from 'react-native-paper';

import { ErrorState, LoadingState } from '../../../components/StateViews';
import type { RootStackParamList } from '../../../navigation/types';
import { getErrorMessage, isRequestCancelled } from '../../../services/apiClient';
import { getProductById } from '../../../services/productService';
import { spacing } from '../../../theme';
import type { Product } from '../../../types';
import { formatCurrency } from '../../../utils/format';

export default function ProductDetailsSolution() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'ProductDetails'>>();
  const { colors } = useTheme();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setError(null);
    getProductById(params.productId, controller.signal)
      .then(setProduct)
      .catch((requestError) => {
        if (!isRequestCancelled(requestError)) setError(getErrorMessage(requestError));
      });
    return () => controller.abort();
  }, [params.productId, reloadCount]);

  if (error) return <ErrorState message={error} onRetry={() => setReloadCount((count) => count + 1)} />;
  if (!product) return <LoadingState label="Loading product..." />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="contain" />
      <Text variant="headlineSmall">{product.title}</Text>
      {product.brand ? (
        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
          {product.brand}
        </Text>
      ) : null}
      <View style={styles.row}>
        <Text variant="headlineMedium" style={{ color: colors.primary }}>
          {formatCurrency(product.price)}
        </Text>
        <View style={styles.rating}>
          <Star size={18} color="#F59E0B" fill="#F59E0B" />
          <Text variant="titleMedium">{product.rating.toFixed(1)}</Text>
        </View>
      </View>
      <View style={styles.row}>
        <Chip compact>{product.category}</Chip>
        <Text variant="labelLarge">{product.stock > 0 ? `In stock: ${product.stock}` : 'Out of stock'}</Text>
      </View>
      <Text variant="bodyLarge">{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.md },
  image: { height: 260, width: '100%', backgroundColor: '#FFFFFF', borderRadius: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
