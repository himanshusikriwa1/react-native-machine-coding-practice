import { Star } from 'lucide-react-native';
import React, { memo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';

import { spacing } from '../../../theme';
import type { Product } from '../../../types';
import { formatCurrency } from '../../../utils/format';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

export const ProductCard = memo(function ProductCard({ product, onPress }: ProductCardProps) {
  const { colors } = useTheme();
  return (
    <Card style={styles.card} mode="elevated" onPress={() => onPress(product)}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="contain" />
      <Card.Content style={styles.content}>
        <Text variant="titleSmall" numberOfLines={2}>
          {product.title}
        </Text>
        <Text variant="labelSmall" style={{ color: colors.onSurfaceVariant }}>
          {product.category}
        </Text>
        <View style={styles.footer}>
          <Text testID="product-price" variant="titleMedium" style={{ color: colors.primary }}>
            {formatCurrency(product.price)}
          </Text>
          <View style={styles.rating}>
            <Star size={14} color="#F59E0B" fill="#F59E0B" />
            <Text variant="labelMedium">{product.rating.toFixed(1)}</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
});

const styles = StyleSheet.create({
  card: { flex: 1, margin: spacing.xs },
  image: { height: 110, width: '100%', backgroundColor: '#F8FAFC', borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  content: { paddingTop: spacing.sm, gap: 2 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.xs },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 2 },
});
