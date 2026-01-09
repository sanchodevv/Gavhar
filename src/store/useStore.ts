import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, MenuItem, User, Language } from '../types';

interface StoreState {
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  
  // Cart
  cartItems: CartItem[];
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
  
  // User
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: () => boolean;
  
  // UI
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Language
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      
      // Cart
      cartItems: [],
      addToCart: (item, quantity = 1) => {
        const existingItem = get().cartItems.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
          set({
            cartItems: get().cartItems.map(cartItem =>
              cartItem.id === item.id
                ? { ...cartItem, quantity: cartItem.quantity + quantity }
                : cartItem
            )
          });
        } else {
          set({
            cartItems: [...get().cartItems, { ...item, quantity }]
          });
        }
      },
      
      removeFromCart: (itemId) => {
        set({
          cartItems: get().cartItems.filter(item => item.id !== itemId)
        });
      },
      
      updateCartQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId);
          return;
        }
        set({
          cartItems: get().cartItems.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
        });
      },
      
      clearCart: () => set({ cartItems: [] }),
      
      getCartTotal: () => {
        return get().cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      getCartItemsCount: () => {
        return get().cartItems.reduce((count, item) => count + item.quantity, 0);
      },
      
      // User
      user: null,
      setUser: (user) => set({ user }),
      isAuthenticated: () => get().user !== null,
      
      // UI
      isCartOpen: false,
      setIsCartOpen: (open) => set({ isCartOpen: open }),
      isMobileMenuOpen: false,
      setIsMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
    }),
    {
      name: 'gavhar-store',
      partialize: (state) => ({
        language: state.language,
        cartItems: state.cartItems,
        user: state.user,
      }),
    }
  )
);