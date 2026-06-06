export interface Product {
  id: string;
  title: string;
  category: 'men' | 'women' | 'kids' | 'accessories';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  description: string;
  sizes: string[];
  colors: { name: string; class: string }[];
  inStock: boolean;
  arrivalDate: string;
  featured?: boolean;
  fabric: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export type CategoryFilter = 'all' | 'men' | 'women' | 'kids' | 'accessories';

export interface OrderDetails {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'cash' | 'card';
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}
