import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { getProductById, getProducts } from '../../services/productService';
import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import type { Product } from '../../types';
import ProductDetailsSolution from '../solutions/product-listing/ProductDetailsSolution';
import ProductListSolution from '../solutions/product-listing/ProductListSolution';
import ProductDetailsStarter from '../starter/ProductDetailsStarter';
import ProductListStarter from '../starter/ProductListStarter';

jest.mock('../../services/productService');
const mockedGetProducts = jest.mocked(getProducts);
const mockedGetProductById = jest.mocked(getProductById);

const ProductList = pickImplementation(ProductListSolution, ProductListStarter);
const ProductDetails = pickImplementation(ProductDetailsSolution, ProductDetailsStarter);

function makeProduct(id: number, title: string, price: number, category: string): Product {
  return {
    id,
    title,
    price,
    category,
    description: `${title} description`,
    rating: 4.5,
    brand: 'Acme',
    stock: 10,
    thumbnail: 'https://example.com/image.png',
  };
}

const PRODUCTS = [
  makeProduct(1, 'Phone X', 999, 'smartphones'),
  makeProduct(2, 'Mascara', 9.99, 'beauty'),
  makeProduct(3, 'Phone Lite', 299, 'smartphones'),
];

// A tiny navigator with just the screens under test (both details route names are registered,
// so the test works for the solution and for your starter).
const Stack = createNativeStackNavigator();

function ProductsFlow() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="ProductList" component={ProductList} />
        <Stack.Screen name="ProductDetails" component={ProductDetails} />
        <Stack.Screen name="StarterProductDetails" component={ProductDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function visiblePrices() {
  return screen.getAllByTestId('product-price').map((node) => node.props.children);
}

describe('Task 5: Product listing', () => {
  beforeEach(() => {
    mockedGetProducts.mockReset().mockResolvedValue(PRODUCTS);
    mockedGetProductById.mockReset().mockImplementation(async (id) => PRODUCTS.find((p) => p.id === id)!);
  });

  it('renders products from the API', async () => {
    await renderWithProviders(<ProductsFlow />);

    expect(await screen.findByText('Phone X')).toBeOnTheScreen();
    expect(screen.getByText('Mascara')).toBeOnTheScreen();
    expect(screen.getByText('$9.99')).toBeOnTheScreen();
  });

  it('searches by title', async () => {
    await renderWithProviders(<ProductsFlow />);
    await screen.findByText('Phone X');

    await fireEvent.changeText(screen.getByPlaceholderText('Search products'), 'phone');

    expect(screen.getByText('Phone X')).toBeOnTheScreen();
    expect(screen.queryByText('Mascara')).not.toBeOnTheScreen();
  });

  it('filters by category and sorts by price', async () => {
    await renderWithProviders(<ProductsFlow />);
    await screen.findByText('Phone X');

    await fireEvent.press(screen.getByLabelText('Category smartphones'));
    expect(screen.queryByText('Mascara')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Sort by price: low to high'));
    expect(visiblePrices()).toEqual(['$299.00', '$999.00']);

    await fireEvent.press(screen.getByLabelText('Sort by price: high to low'));
    expect(visiblePrices()).toEqual(['$999.00', '$299.00']);
  });

  it('shows an empty state when nothing matches', async () => {
    await renderWithProviders(<ProductsFlow />);
    await screen.findByText('Phone X');

    await fireEvent.changeText(screen.getByPlaceholderText('Search products'), 'laptop');

    expect(screen.getByText('No products found')).toBeOnTheScreen();
  });

  it('navigates to the details screen', async () => {
    await renderWithProviders(<ProductsFlow />);

    await fireEvent.press(await screen.findByText('Mascara'));

    expect(await screen.findByText('Mascara description')).toBeOnTheScreen();
    expect(mockedGetProductById).toHaveBeenCalledWith(2, expect.anything());
  });

  it('shows an error with Retry when loading fails', async () => {
    mockedGetProducts.mockReset().mockRejectedValueOnce(new Error('Server error')).mockResolvedValueOnce(PRODUCTS);
    await renderWithProviders(<ProductsFlow />);

    expect(await screen.findByText('Server error')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('Retry'));
    expect(await screen.findByText('Phone X')).toBeOnTheScreen();
  });
});
