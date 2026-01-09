export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isSpicy?: boolean;
  isVegetarian?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  street: string;
  city: string;
  apartment?: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'on-the-way' | 'delivered';
  address: Address;
  phone: string;
  createdAt: Date;
  estimatedDelivery?: Date;
}

export type Language = 'uz' | 'ru' | 'en';
export type PaymentMethod = 'cash' | 'click' | 'payme' | 'paypal' | 'stripe';