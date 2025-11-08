import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, MerchItem, Show } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MerchItem | Show, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const DEFAULT_TICKET_PURCHASE_LIMIT = 10;

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const localData = localStorage.getItem('cart');
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Could not parse cart data from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item: MerchItem | Show, quantity: number = 1) => {
    const isMerch = 'category' in item;
    const itemId = isMerch ? `merch-${item.id}` : `ticket-${item.id}`;
    const limit = isMerch ? item.purchaseLimit : (item.purchaseLimit ?? DEFAULT_TICKET_PURCHASE_LIMIT);

    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === itemId);
      const currentQuantity = existingItem ? existingItem.quantity : 0;
      const newQuantity = currentQuantity + quantity;
      
      if (limit && newQuantity > limit) {
          alert(`You can only add up to ${limit} of this item.`);
          return prevItems;
      }

      if (existingItem) {
        return prevItems.map(i =>
          i.id === itemId ? { ...i, quantity: newQuantity } : i
        );
      } else {
        const newItem: CartItem = isMerch
          ? {
              id: `merch-${item.id}`,
              name: item.name,
              price: item.price,
              imageUrl: item.imageUrl,
              quantity: quantity,
              purchaseLimit: item.purchaseLimit,
              type: 'merch',
            }
          : {
              id: `ticket-${item.id}`,
              name: `Ticket: ${item.venue}`,
              price: item.ticketPrice,
              quantity: quantity,
              purchaseLimit: item.purchaseLimit ?? DEFAULT_TICKET_PURCHASE_LIMIT,
              type: 'ticket',
              showDetails: {
                venue: item.venue,
                city: item.city,
                date: item.date,
              },
            };
        return [...prevItems, newItem];
      }
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    setCartItems(prevItems => {
        const itemToUpdate = prevItems.find(item => item.id === itemId);
        if (itemToUpdate && itemToUpdate.purchaseLimit && quantity > itemToUpdate.purchaseLimit) {
            alert(`You can only have up to ${itemToUpdate.purchaseLimit} of this item in your cart.`);
            return prevItems;
        }
        return prevItems.map(item => (item.id === itemId ? { ...item, quantity } : item)).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };
  
  const clearCart = () => {
      setCartItems([]);
  }

  const getItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const value: CartContextType = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getItemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};