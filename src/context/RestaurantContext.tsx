import React, { createContext, useContext, useState } from 'react';
import { Restaurant, MenuItem } from '../types';
import { RESTAURANTS } from '../data/mockData';

interface RestaurantContextType {
  restaurants: Restaurant[];
  updateRestaurant: (id: string, details: Partial<Omit<Restaurant, 'id' | 'menu'>>) => void;
  addMenuItem: (restaurantId: string, item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (restaurantId: string, itemId: string, item: Omit<MenuItem, 'id'>) => void;
  deleteMenuItem: (restaurantId: string, itemId: string) => void;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => {
    const saved = localStorage.getItem('qb_restaurants');
    return saved ? JSON.parse(saved) : RESTAURANTS;
  });

  const saveRestaurants = (updated: Restaurant[]) => {
    setRestaurants(updated);
    localStorage.setItem('qb_restaurants', JSON.stringify(updated));
  };

  const updateRestaurant = (id: string, details: Partial<Omit<Restaurant, 'id' | 'menu'>>) => {
    const updated = restaurants.map(r => {
      if (r.id === id) {
        return { ...r, ...details };
      }
      return r;
    });
    saveRestaurants(updated);
  };

  const addMenuItem = (restaurantId: string, item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...item,
      id: `menu_${restaurantId}_${Date.now()}`
    };
    const updated = restaurants.map(r => {
      if (r.id === restaurantId) {
        return { ...r, menu: [...r.menu, newItem] };
      }
      return r;
    });
    saveRestaurants(updated);
  };

  const updateMenuItem = (restaurantId: string, itemId: string, updatedItem: Omit<MenuItem, 'id'>) => {
    const updated = restaurants.map(r => {
      if (r.id === restaurantId) {
        return {
          ...r,
          menu: r.menu.map(m => m.id === itemId ? { ...updatedItem, id: itemId } : m)
        };
      }
      return r;
    });
    saveRestaurants(updated);
  };

  const deleteMenuItem = (restaurantId: string, itemId: string) => {
    const updated = restaurants.map(r => {
      if (r.id === restaurantId) {
        return {
          ...r,
          menu: r.menu.filter(m => m.id !== itemId)
        };
      }
      return r;
    });
    saveRestaurants(updated);
  };

  return (
    <RestaurantContext.Provider value={{
      restaurants,
      updateRestaurant,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem
    }}>
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurants = () => {
  const context = useContext(RestaurantContext);
  if (!context) throw new Error('useRestaurants must be used within a RestaurantProvider');
  return context;
};
