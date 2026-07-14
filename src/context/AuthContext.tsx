import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { DEMO_USERS, ADMIN_USER, DEMO_PASSWORD } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  theme: string;
  login: (identity: string, password: string) => { success: boolean; error?: string };
  signUp: (name: string, email: string, phone: string, password: string) => { success: boolean; error?: string };
  guestLogin: () => void;
  logout: () => void;
  updateUserAddress: (address: string) => void;
  switchRole: (role: 'customer' | 'owner' | 'driver' | 'admin') => void;
  changeTheme: (theme: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('qb_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [theme, setTheme] = useState<string>(() => {
    return localStorage.getItem('qb_theme') || 'orange';
  });

  const isAuthenticated = user !== null;

  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('qb_theme', newTheme);
  };

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const login = (identity: string, password: string) => {
    const cleanId = identity.trim().toLowerCase();
    const isValidPassword = password === DEMO_PASSWORD;

    if (!isValidPassword) {
      return { success: false, error: 'Incorrect password. (Tip: Use 2006 for demo accounts)' };
    }

    if (cleanId === 'admin' || cleanId === 'admin@quickbite.com') {
      setUser(ADMIN_USER);
      localStorage.setItem('qb_user', JSON.stringify(ADMIN_USER));
      localStorage.removeItem('qb_logged_out');
      return { success: true };
    }

    const matchedDemoUser = DEMO_USERS.find(
      u => u.name.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId
    );

    if (matchedDemoUser) {
      setUser(matchedDemoUser);
      localStorage.setItem('qb_user', JSON.stringify(matchedDemoUser));
      localStorage.removeItem('qb_logged_out');
      return { success: true };
    }

    if (identity.length >= 3) {
      const newUser: User = {
        id: `usr_${Date.now()}`,
        name: identity.split('@')[0],
        email: identity.includes('@') ? identity : `${identity}@example.com`,
        phone: '+91 99999 88888',
        address: '123, Downtown Main Street, Bengaluru',
        role: 'customer'
      };
      setUser(newUser);
      localStorage.setItem('qb_user', JSON.stringify(newUser));
      localStorage.removeItem('qb_logged_out');
      return { success: true };
    }

    return { success: false, error: 'Please enter a valid username (min. 3 characters)' };
  };

  const signUp = (name: string, email: string, phone: string, password: string) => {
    const matchedDemoUser = DEMO_USERS.find(
      u => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (matchedDemoUser) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      phone,
      address: '123, Downtown Main Street, Bengaluru',
      role: 'customer'
    };

    setUser(newUser);
    localStorage.setItem('qb_user', JSON.stringify(newUser));
    localStorage.removeItem('qb_logged_out');
    return { success: true };
  };

  const guestLogin = () => {
    const guestUser: User = {
      id: `usr_guest_${Date.now()}`,
      name: 'Guest User',
      email: 'guest@quickbite.com',
      phone: '+91 99999 99999',
      address: '',
      role: 'customer'
    };
    setUser(guestUser);
    localStorage.setItem('qb_user', JSON.stringify(guestUser));
    localStorage.removeItem('qb_logged_out');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('qb_user');
    localStorage.setItem('qb_logged_out', 'true');
  };

  const updateUserAddress = (newAddress: string) => {
    if (user) {
      const updatedUser = { ...user, address: newAddress };
      setUser(updatedUser);
      localStorage.setItem('qb_user', JSON.stringify(updatedUser));
    }
  };

  const switchRole = (role: 'customer' | 'owner' | 'driver' | 'admin') => {
    if (user) {
      let updatedUser = { ...user, role };
      if (role === 'admin') {
        updatedUser = {
          ...ADMIN_USER,
          role: 'admin'
        };
      } else if (role === 'customer' && user.id === 'usr_admin') {
        updatedUser = {
          ...DEMO_USERS[0],
          role: 'customer'
        };
      }
      setUser(updatedUser);
      localStorage.setItem('qb_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      theme,
      login,
      signUp,
      guestLogin,
      logout,
      updateUserAddress,
      switchRole,
      changeTheme
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
