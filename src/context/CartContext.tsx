import React, { createContext, useContext, useState, useEffect } from 'react';
import { Cart, CartItem, Dish, Order } from '../types';
import { auth, db } from '../lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

interface CartContextType {
  cart: Cart | null;
  activeOrder: Order | null;
  conflictItem: { restaurantId: string; restaurantName: string; dish: Dish } | null;
  addToCart: (restaurantId: string, restaurantName: string, dish: Dish) => void;
  removeFromCart: (dishId: string) => void;
  updateQuantity: (dishId: string, delta: number) => void;
  clearCart: () => void;
  resolveConflict: (replace: boolean) => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'status' | 'timestamp'>) => Order;
  updateOrderStatus: (status: Order['status']) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart | null>(() => {
    const saved = localStorage.getItem('zomato_clone_cart');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeOrder, setActiveOrder] = useState<Order | null>(() => {
    const saved = localStorage.getItem('zomato_clone_active_order');
    return saved ? JSON.parse(saved) : null;
  });

  const [conflictItem, setConflictItem] = useState<{
    restaurantId: string;
    restaurantName: string;
    dish: Dish;
  } | null>(null);

  useEffect(() => {
    if (cart) {
      localStorage.setItem('zomato_clone_cart', JSON.stringify(cart));
    } else {
      localStorage.removeItem('zomato_clone_cart');
    }
  }, [cart]);

  useEffect(() => {
    if (activeOrder) {
      localStorage.setItem('zomato_clone_active_order', JSON.stringify(activeOrder));
    } else {
      localStorage.removeItem('zomato_clone_active_order');
    }
  }, [activeOrder]);

  const addToCart = (restaurantId: string, restaurantName: string, dish: Dish) => {
    if (cart && cart.restaurantId !== restaurantId && cart.items.length > 0) {
      // Conflict! Single restaurant rule breached.
      setConflictItem({ restaurantId, restaurantName, dish });
      return;
    }

    setCart((prev) => {
      const items = prev ? [...prev.items] : [];
      const existingIndex = items.findIndex((item) => item.dish.id === dish.id);

      if (existingIndex > -1) {
        items[existingIndex] = {
          ...items[existingIndex],
          quantity: items[existingIndex].quantity + 1,
        };
      } else {
        items.push({ dish, quantity: 1 });
      }

      return {
        restaurantId,
        restaurantName,
        items,
      };
    });
  };

  const removeFromCart = (dishId: string) => {
    setCart((prev) => {
      if (!prev) return null;
      const items = prev.items
        .map((item) => {
          if (item.dish.id === dishId) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);

      if (items.length === 0) {
        return null;
      }

      return {
        ...prev,
        items,
      };
    });
  };

  const updateQuantity = (dishId: string, delta: number) => {
    setCart((prev) => {
      if (!prev) return null;
      const items = prev.items
        .map((item) => {
          if (item.dish.id === dishId) {
            return { ...item, quantity: Math.max(0, item.quantity + delta) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);

      if (items.length === 0) {
        return null;
      }

      return {
        ...prev,
        items,
      };
    });
  };

  const clearCart = () => {
    setCart(null);
  };

  const resolveConflict = (replace: boolean) => {
    if (replace && conflictItem) {
      setCart({
        restaurantId: conflictItem.restaurantId,
        restaurantName: conflictItem.restaurantName,
        items: [{ dish: conflictItem.dish, quantity: 1 }],
      });
    }
    setConflictItem(null);
  };

  const placeOrder = (orderData: Omit<Order, 'id' | 'status' | 'timestamp'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ZMT-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'accepted',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Save order to Firestore if user is logged in
    if (auth.currentUser) {
      try {
        setDoc(doc(db, 'orders', newOrder.id), {
          ...newOrder,
          userId: auth.currentUser.uid,
          userEmail: auth.currentUser.email || '',
          createdAt: new Date().toISOString()
        }).catch((e) => {
          console.error("Async error saving order to Firestore:", e);
        });
      } catch (e) {
        console.error("Sync error saving order to Firestore:", e);
      }
    }

    setActiveOrder(newOrder);
    setCart(null);
    return newOrder;
  };

  const updateOrderStatus = (status: Order['status']) => {
    setActiveOrder((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        status,
      };
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        activeOrder,
        conflictItem,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        resolveConflict,
        placeOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
