import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RestaurantProvider } from './context/RestaurantContext';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { Layout } from './components/Layout';
import { AuthPage } from './pages/AuthPage';
import { RestaurantsPage } from './pages/RestaurantsPage';
import { RestaurantDetailsPage } from './pages/RestaurantDetailsPage';
import { SearchPage } from './pages/SearchPage';
import { OrdersHistoryPage } from './pages/OrdersHistoryPage';
import { PaymentPage } from './pages/PaymentPage';
import { DeliveryPage } from './pages/DeliveryPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

// Route guard showing AuthPage as the landing screen if not authenticated
const RootRoute: React.FC = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <RestaurantsPage /> : <AuthPage />;
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <RestaurantProvider>
          <CartProvider>
            <OrderProvider>
              <Layout>
                <Routes>
                  <Route path="/" element={<RootRoute />} />
                  <Route path="/auth" element={<AuthPage />} />
                  <Route path="/restaurant/:id" element={<RestaurantDetailsPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/orders" element={<OrdersHistoryPage />} />
                  <Route path="/payment" element={<PaymentPage />} />
                  <Route path="/delivery" element={<DeliveryPage />} />
                  <Route path="/admin" element={<AdminDashboardPage />} />
                  {/* Catch-all redirect to home */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Layout>
            </OrderProvider>
          </CartProvider>
        </RestaurantProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
