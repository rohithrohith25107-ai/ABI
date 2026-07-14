import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderStatus, CartItem } from '../types';
import { PAST_ORDERS } from '../data/mockData';

interface OrderContextType {
  orders: Order[];
  currentOrder: Order | null;
  placeOrder: (
    items: CartItem[],
    totals: { subtotal: number; deliveryFee: number; tax: number; total: number },
    paymentMethod: string,
    customerDetails: { name: string; phone: string; address: string },
    restaurantDetails: { id: string; name: string }
  ) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setCurrentOrder: (order: Order | null) => void;
  submitOrderFeedback: (orderId: string, rating: number, review: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const STATUS_SEQUENCE: OrderStatus[] = ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('qb_orders');
    return saved ? JSON.parse(saved) : PAST_ORDERS;
  });

  const [currentOrder, setCurrentOrderState] = useState<Order | null>(() => {
    const saved = localStorage.getItem('qb_current_order');
    return saved ? JSON.parse(saved) : null;
  });

  const setCurrentOrder = (order: Order | null) => {
    setCurrentOrderState(order);
    if (order) {
      localStorage.setItem('qb_current_order', JSON.stringify(order));
    } else {
      localStorage.removeItem('qb_current_order');
    }
  };

  const saveOrders = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    localStorage.setItem('qb_orders', JSON.stringify(updatedOrders));
  };

  const placeOrder = (
    items: CartItem[],
    totals: { subtotal: number; deliveryFee: number; tax: number; total: number },
    paymentMethod: string,
    customerDetails: { name: string; phone: string; address: string },
    restaurantDetails: { id: string; name: string }
  ) => {
    const mockAgent = { id: 'agent_1', name: 'Ramesh Kumar', phone: '+91 91234 56780' };
    
    const newOrder: Order = {
      id: `ord_${Math.floor(1000 + Math.random() * 9000)}`,
      items,
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      tax: totals.tax,
      total: totals.total,
      status: 'Placed',
      timestamp: new Date().toISOString(),
      paymentMethod,
      customerName: customerDetails.name,
      customerPhone: customerDetails.phone,
      customerAddress: customerDetails.address,
      restaurantId: restaurantDetails.id,
      restaurantName: restaurantDetails.name,
      deliveryAgent: mockAgent
    };

    const updated = [newOrder, ...orders];
    saveOrders(updated);
    setCurrentOrder(newOrder);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        const updatedOrder = { ...o, status };
        if (currentOrder && currentOrder.id === orderId) {
          setCurrentOrder(updatedOrder);
        }
        return updatedOrder;
      }
      return o;
    });
    saveOrders(updated);
  };

  const submitOrderFeedback = (orderId: string, rating: number, review: string) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        const updatedOrder = { ...o, rating, review };
        if (currentOrder && currentOrder.id === orderId) {
          setCurrentOrder(updatedOrder);
        }
        return updatedOrder;
      }
      return o;
    });
    saveOrders(updated);
  };

  // Simulating active order auto-progression
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(prevOrders => {
        let changed = false;
        const updated = prevOrders.map(order => {
          if (order.status !== 'Delivered') {
            const currentIndex = STATUS_SEQUENCE.indexOf(order.status);
            if (currentIndex !== -1 && currentIndex < STATUS_SEQUENCE.length - 1) {
              const nextStatus = STATUS_SEQUENCE[currentIndex + 1];
              changed = true;
              
              const updatedOrder = { ...order, status: nextStatus };
              if (currentOrder && currentOrder.id === order.id) {
                setTimeout(() => {
                  setCurrentOrder(updatedOrder);
                }, 0);
              }
              return updatedOrder;
            }
          }
          return order;
        });

        if (changed) {
          localStorage.setItem('qb_orders', JSON.stringify(updated));
          return updated;
        }
        return prevOrders;
      });
    }, 12000);

    return () => clearInterval(interval);
  }, [currentOrder]);

  return (
    <OrderContext.Provider value={{
      orders,
      currentOrder,
      placeOrder,
      updateOrderStatus,
      setCurrentOrder,
      submitOrderFeedback
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrders must be used within an OrderProvider');
  return context;
};
