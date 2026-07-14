export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  role: 'customer' | 'owner' | 'driver' | 'admin';
}

export type FoodCategory = 'Starters' | 'Main Course' | 'Desserts' | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  isVeg: boolean;
  category: FoodCategory;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string; // e.g., "30-40 mins"
  address: string;
  phone: string;
  hours: string;
  banner: string;
  menu: MenuItem[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  restaurantId: string;
}

export type OrderStatus = 'Placed' | 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered';

export interface DeliveryAgent {
  id: string;
  name: string;
  phone: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  timestamp: string;
  paymentMethod: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  restaurantName: string;
  restaurantId: string;
  deliveryAgent?: DeliveryAgent;
  rating?: number;
  review?: string;
}
