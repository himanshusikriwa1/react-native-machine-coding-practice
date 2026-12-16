import type { Exercise } from '../types';

export const productListingQuestion: Exercise = {
  id: 'product-listing',
  kind: 'task',
  title: 'Product Listing & Details',
  screenName: 'Product Listing',
  summary: 'Catalogue with search, category filter, price sort and a details screen.',
  difficulty: 'Medium',
  timeLimitMinutes: 60,
  concepts: ['Navigation', 'API integration', 'useMemo', 'FlatList numColumns', 'Route params'],
  problemStatement:
    'Build the catalogue of a shopping app. Fetch products from the API, let the user search, filter by ' +
    'category and sort by price, and open a product details screen through React Navigation.',
  requirements: [
    'Fetch products on mount; show loading, and an error state with a "Retry" button.',
    'Render products in a FlatList (2 columns): image, title, category, price ("$9.99") and rating.',
    'Search by title or brand, case-insensitive (placeholder "Search products").',
    'Category chips: "All" + every category found in the data (accessibilityLabel "Category <name>"); one selected at a time.',
    'Sort by price ascending / descending, plus the default order. Never mutate the original array.',
    'Search, category and sort must combine correctly; show "No products found" when empty.',
    'Tapping a product navigates to a details screen that receives only the productId and fetches the product.',
    'Details screen: image, title, brand, price, rating, category, stock and description, with loading/error states.',
  ],
  expectedOutput: [
    'List of 100 products in two columns with "100 products" counter.',
    'Category "smartphones" + sort "Price ↑" shows the cheapest phone first.',
    'Tapping "Essence Mascara Lash Princess" opens its details with description and "In stock: 99".',
  ],
  sampleData: `GET https://dummyjson.com/products?limit=100&select=id,title,description,price,rating,category,brand,stock,thumbnail
{
  "products": [
    { "id": 1, "title": "Essence Mascara Lash Princess", "price": 9.99, "rating": 2.56,
      "category": "beauty", "brand": "Essence", "stock": 99,
      "thumbnail": "https://cdn.dummyjson.com/product-images/beauty/.../thumbnail.webp",
      "description": "The Essence Mascara Lash Princess is a popular mascara..." }
  ],
  "total": 194, "skip": 0, "limit": 100
}`,
  testContract: [
    'Search placeholder: "Search products"',
    'Category chips accessibilityLabel: "Category All", "Category <category>" (e.g. "Category smartphones")',
    'Sort accessibilityLabel: "Sort by price: low to high", "Sort by price: high to low"',
    'Price text testID: "product-price", formatted "$9.99"',
    'Empty text: "No products found"',
    'Calls getProducts / getProductById from src/services/productService (mocked in tests)',
  ],
  hints: [
    'Keep products, query, category and sort in state; compute the visible list in one useMemo.',
    '`[...list].sort(...)`: Array.prototype.sort mutates in place.',
    'Pass only the id through navigation params, not the whole object.',
  ],
  starterFile: 'src/interview/starter/ProductListStarter.tsx',
  testFile: 'src/interview/tests/productListing.test.tsx',
};
