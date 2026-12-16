import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { Chip, SegmentedButtons, Text } from 'react-native-paper';

import { AppSearchbar } from '../../../components/AppSearchbar';
import { EmptyState, ErrorState, LoadingState } from '../../../components/StateViews';
import type { RootNavigation } from '../../../navigation/types';
import { getErrorMessage, isRequestCancelled } from '../../../services/apiClient';
import { getProducts } from '../../../services/productService';
import { spacing } from '../../../theme';
import type { Product } from '../../../types';
import { ProductCard } from './ProductCard';

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

const ALL_CATEGORIES = 'all';

export default function ProductListSolution() {
  const navigation = useNavigation<RootNavigation>();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    getProducts(controller.signal)
      .then(setProducts)
      .catch((requestError) => {
        if (!isRequestCancelled(requestError)) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [reloadCount]);

  const categories = useMemo(
    () => [ALL_CATEGORIES, ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );

  // Filter, then sort. Copy before sorting: never mutate state.
  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesQuery =
        !query || product.title.toLowerCase().includes(query) || product.brand?.toLowerCase().includes(query);
      const matchesCategory = category === ALL_CATEGORIES || product.category === category;
      return matchesQuery && matchesCategory;
    });
    if (sortOrder === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortOrder === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, searchQuery, category, sortOrder]);

  const openProduct = useCallback(
    (product: Product) => navigation.navigate('ProductDetails', { productId: product.id }),
    [navigation],
  );

  if (isLoading) return <LoadingState label="Loading products..." />;
  if (error) return <ErrorState message={error} onRetry={() => setReloadCount((count) => count + 1)} />;

  return (
    <View style={styles.container}>
      <AppSearchbar
        placeholder="Search products"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchbar}
      />
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {categories.map((item) => (
            <Chip
              key={item}
              accessibilityLabel={`Category ${item === ALL_CATEGORIES ? 'All' : item}`}
              selected={category === item}
              showSelectedCheck={false}
              mode={category === item ? 'flat' : 'outlined'}
              onPress={() => setCategory(item)}
            >
              {item === ALL_CATEGORIES ? 'All' : item}
            </Chip>
          ))}
        </ScrollView>
      </View>
      <SegmentedButtons
        style={styles.sort}
        value={sortOrder}
        onValueChange={(value) => setSortOrder(value as SortOrder)}
        buttons={[
          { value: 'featured', label: 'Featured' },
          { value: 'price-asc', label: 'Price ↑', accessibilityLabel: 'Sort by price: low to high' },
          { value: 'price-desc', label: 'Price ↓', accessibilityLabel: 'Sort by price: high to low' },
        ]}
      />
      <Text variant="labelMedium" style={styles.count}>{`${visibleProducts.length} products`}</Text>
      <FlatList
        data={visibleProducts}
        keyExtractor={(product) => String(product.id)}
        numColumns={2}
        renderItem={({ item }) => <ProductCard product={item} onPress={openProduct} />}
        contentContainerStyle={[styles.list, visibleProducts.length === 0 && styles.emptyList]}
        ListEmptyComponent={<EmptyState title="No products found" message="Try another search or category." />}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={8}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchbar: { margin: spacing.lg, marginBottom: spacing.sm },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  sort: { marginHorizontal: spacing.lg },
  count: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  list: { padding: spacing.md },
  emptyList: { flexGrow: 1 },
});
