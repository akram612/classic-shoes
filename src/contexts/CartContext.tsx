import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { Cart, CartItem, calculateCartTotal, calculateItemCount } from '@/types/cart';

interface CartContextType {
  // Cart state
  items: CartItem[];
  total: number;
  itemCount: number;
  
  // Cart actions
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  updateItemQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
}

const CART_STORAGE_KEY = 'shoes_cart';

const CartContext = createContext<CartContextType | undefined>(undefined);

const getInitialCart = (): Cart => {
  if (typeof window === 'undefined') {
    return { items: [], total: 0, itemCount: 0 };
  }
  
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      return JSON.parse(savedCart);
    }
  } catch (error) {
    console.error('Failed to parse cart from localStorage', error);
  }
  
  return { items: [], total: 0, itemCount: 0 };
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart>(getInitialCart);

  // Update localStorage when cart changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  }, [cart]);

  const updateCart = useCallback((items: CartItem[]) => {
    const total = calculateCartTotal(items);
    const itemCount = calculateItemCount(items);
    setCart({ items, total, itemCount });
  }, []);

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.items.findIndex(
        i => i.id === item.id && i.size === item.size
      );

      let newItems;
      if (existingItemIndex >= 0) {
        // Item exists, update quantity
        newItems = [...prevCart.items];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + 1
        };
      } else {
        // Add new item
        newItems = [...prevCart.items, { ...item, quantity: 1 }];
      }

      const total = calculateCartTotal(newItems);
      const itemCount = calculateItemCount(newItems);
      return { items: newItems, total, itemCount };
    });
  }, []);

  const updateItemQuantity = useCallback((id: string, quantity: number) => {
    setCart(prevCart => {
      if (quantity <= 0) {
        // If quantity is 0 or less, remove the item
        const newItems = prevCart.items.filter(item => item.id !== id);
        const total = calculateCartTotal(newItems);
        const itemCount = calculateItemCount(newItems);
        return { items: newItems, total, itemCount };
      }
      
      // Otherwise, update the quantity
      const newItems = prevCart.items.map(item => 
        item.id === id ? { ...item, quantity } : item
      );
      
      const total = calculateCartTotal(newItems);
      const itemCount = calculateItemCount(newItems);
      return { items: newItems, total, itemCount };
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart(prevCart => {
      const newItems = prevCart.items.filter(item => item.id !== id);
      const total = calculateCartTotal(newItems);
      const itemCount = calculateItemCount(newItems);
      return { items: newItems, total, itemCount };
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart({ items: [], total: 0, itemCount: 0 });
  }, []);

  const isInCart = useCallback((id: string) => {
    return cart.items.some(item => item.id === id);
  }, [cart.items]);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({
    items: cart.items,
    total: cart.total,
    itemCount: cart.itemCount,
    addItem,
    updateItemQuantity,
    removeItem,
    clearCart,
    isInCart
  }), [cart.items, cart.total, cart.itemCount, addItem, updateItemQuantity, removeItem, clearCart, isInCart]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  
  return context;
};

export default CartContext;
