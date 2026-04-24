export type Category = 'men' | 'women' | 'children';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: Category;
  subCategory: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: 'New' | 'Sale' | 'Hot' | 'Limited';
  description: string;
  sizes: string[];
  colors: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}
