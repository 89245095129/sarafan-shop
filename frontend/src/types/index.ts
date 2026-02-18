export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  subcategories: Subcategory[];
  created_at: string;
}

export interface Subcategory {
  id: number;
  name: string;
  slug: string;
  image: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  category_id: number;
  subcategory: string;
  subcategory_id: number;
  price: number;
  images: {
    small: string;
    medium: string;
    large: string;
  };
  created_at: string;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  total_price: number;
  created_at: string;
}

export interface Cart {
  id: number;
  items: CartItem[];
  total_items: number;
  total_price: number;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
}
