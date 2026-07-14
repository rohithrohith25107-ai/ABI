import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem } from '../types';

interface Totals {
  subtotal: number;
  mrpTotal: number;
  discountSavings: number;
  couponDiscount: number;
  deliveryFee: number;
  tax: number;
  codFee: number;
  total: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MenuItem, restaurantId: string) => { success: boolean; conflict?: boolean };
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  restaurantId: string | null;
  appliedCoupon: string | null;
  applyCoupon: (code: string, paymentMethod: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  getCalculatedTotals: (paymentMethod: string) => Totals;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('qb_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [restaurantId, setRestaurantId] = useState<string | null>(() => {
    const saved = localStorage.getItem('qb_cart_restaurant_id');
    return saved || null;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() => {
    return localStorage.getItem('qb_applied_coupon') || null;
  });

  useEffect(() => {
    localStorage.setItem('qb_cart', JSON.stringify(cartItems));
    if (cartItems.length === 0) {
      setRestaurantId(null);
      setAppliedCoupon(null);
      localStorage.removeItem('qb_cart_restaurant_id');
      localStorage.removeItem('qb_applied_coupon');
    } else if (restaurantId) {
      localStorage.setItem('qb_cart_restaurant_id', restaurantId);
    }
  }, [cartItems, restaurantId]);

  const addToCart = (item: MenuItem, restId: string) => {
    if (restaurantId && restaurantId !== restId) {
      return { success: false, conflict: true };
    }

    const existingIndex = cartItems.findIndex(i => i.item.id === item.id);
    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { item, quantity: 1, restaurantId: restId }]);
      setRestaurantId(restId);
    }
    return { success: true };
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    const updated = cartItems.map(i => {
      if (i.item.id === itemId) {
        return { ...i, quantity };
      }
      return i;
    });
    setCartItems(updated);
  };

  const removeFromCart = (itemId: string) => {
    const updated = cartItems.filter(i => i.item.id !== itemId);
    setCartItems(updated);
    if (updated.length === 0) {
      setRestaurantId(null);
      setAppliedCoupon(null);
      localStorage.removeItem('qb_applied_coupon');
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurantId(null);
    setAppliedCoupon(null);
    localStorage.removeItem('qb_applied_coupon');
  };

  const applyCoupon = (code: string, paymentMethod: string) => {
    const cleanCode = code.trim().toUpperCase();
    const sub = cartItems.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);

    if (paymentMethod === 'cod') {
      return { success: false, message: 'Coupons are not valid for Cash on Delivery.' };
    }

    if (cleanCode === 'UPI50') {
      if (paymentMethod !== 'upi') {
        return { success: false, message: 'The UPI50 coupon code is only valid for UPI payments.' };
      }
      setAppliedCoupon('UPI50');
      localStorage.setItem('qb_applied_coupon', 'UPI50');
      return { success: true, message: 'UPI50 applied successfully! Saved ₹50.' };
    }

    if (cleanCode === 'CARD100') {
      if (paymentMethod !== 'card') {
        return { success: false, message: 'The CARD100 coupon code is only valid for Card payments.' };
      }
      if (sub < 400) {
        return { success: false, message: 'CARD100 requires a minimum food order subtotal of ₹400.' };
      }
      setAppliedCoupon('CARD100');
      localStorage.setItem('qb_applied_coupon', 'CARD100');
      return { success: true, message: 'CARD100 applied successfully! Saved ₹100.' };
    }

    return { success: false, message: 'Invalid coupon code. Try UPI50 or CARD100.' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    localStorage.removeItem('qb_applied_coupon');
  };

  // Base calculations
  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
  const deliveryFee = subtotal === 0 ? 0 : (subtotal >= 500 ? 0 : 40);
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = Math.round((subtotal + deliveryFee + tax) * 100) / 100;

  // Comprehensive calculator returning detailed metrics
  const getCalculatedTotals = (paymentMethod: string): Totals => {
    const sub = cartItems.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
    const mrp = Math.round(sub * 1.25);
    const flatDiscount = mrp - sub;
    
    // Check coupon discount
    let coupDiscount = 0;
    if (appliedCoupon === 'UPI50' && paymentMethod === 'upi') {
      coupDiscount = 55 <= sub ? 50 : sub; // coupon doesn't exceed subtotal
    } else if (appliedCoupon === 'CARD100' && paymentMethod === 'card' && sub >= 400) {
      coupDiscount = 100;
    }

    const codFee = paymentMethod === 'cod' ? 12 : 0;
    const delFee = sub === 0 ? 0 : (sub >= 500 ? 0 : 40);
    const gstTax = Math.round(sub * 0.05 * 100) / 100;
    
    const finalTotal = Math.round(Math.max(0, sub + delFee + gstTax + codFee - coupDiscount) * 100) / 100;

    return {
      subtotal: sub,
      mrpTotal: mrp,
      discountSavings: flatDiscount,
      couponDiscount: coupDiscount,
      deliveryFee: delFee,
      tax: gstTax,
      codFee,
      total: finalTotal
    };
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      subtotal,
      deliveryFee,
      tax,
      total,
      restaurantId,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      getCalculatedTotals
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
