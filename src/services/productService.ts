import type { Product } from '../types';
import { apiClient } from './apiClient';

interface ProductListResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const PRODUCT_FIELDS = 'id,title,description,price,rating,category,brand,stock,thumbnail';

/** GET /products: the first 100 products. */
export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await apiClient.get<ProductListResponse>('/products', {
    params: { limit: 100, select: PRODUCT_FIELDS },
    signal,
  });
  return response.data.products;
}

/** GET /products/:id */
export async function getProductById(productId: number, signal?: AbortSignal): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${productId}`, { signal });
  return response.data;
}
