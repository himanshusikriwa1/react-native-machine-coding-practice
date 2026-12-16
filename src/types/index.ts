export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  salary: number;
}

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export type TodoFilter = 'all' | 'pending' | 'completed';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  brand?: string;
  stock: number;
  thumbnail: string;
}

export type UserRole = 'admin' | 'moderator' | 'user';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  role?: UserRole;
  phone?: string;
  company?: { name: string; title: string; department: string };
  address?: { city: string; country: string };
}

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
  /** Created in this session. DummyJSON does not persist writes, so it 404s on PUT/DELETE for these ids. */
  isLocalOnly?: boolean;
}

export interface FeedItem {
  id: string;
  title: string;
  author: string;
  createdAt: string;
}

/** Shape returned by a cursor-paginated endpoint. */
export interface CursorPage<T> {
  items: T[];
  nextCursor: string | null;
  hasMore: boolean;
}
