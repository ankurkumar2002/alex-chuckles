import React from 'react';
import { HashRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import WelcomePopup from './components/WelcomePopup';

import Home from './pages/Home';
import About from './pages/About';
import Shows from './pages/Shows';
import Store from './pages/Store';
import Contact from './pages/Contact';
import CartPage from './pages/CartPage';
import AddressPage from './pages/AddressPage';
import PaymentPage from './pages/PaymentPage';

import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import ShowsManagementPage from './pages/admin/ShowsManagementPage';
import MerchManagementPage from './pages/admin/MerchManagementPage';

import { ThemeProvider } from './hooks/useTheme';
import { DataProvider } from './contexts/DataContext';
import { CartProvider } from './contexts/CartContext';
import { AddressProvider } from './contexts/AddressContext';

const MainLayout: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text min-h-screen font-body">
      {!isAdminRoute && <Navbar />}
      <main className={!isAdminRoute ? 'pt-20' : ''}>
        <Outlet />
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
};

const AdminRoutes: React.FC = () => (
  <ProtectedRoute>
    <AdminLayout>
      <Routes>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="shows" element={<ShowsManagementPage />} />
        <Route path="merch" element={<MerchManagementPage />} />
      </Routes>
    </AdminLayout>
  </ProtectedRoute>
);


function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <CartProvider>
          <AddressProvider>
            <Router>
              <WelcomePopup />
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<About />} />
                  <Route path="shows" element={<Shows />} />
                  <Route path="store" element={<Store />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="cart" element={<CartPage />} />
                  <Route path="address" element={<AddressPage />} />
                  <Route path="payment" element={<PaymentPage />} />
                </Route>
                
                <Route path="/admin/login" element={<LoginPage />} />
                <Route path="/admin/*" element={<AdminRoutes />} />
                
              </Routes>
            </Router>
          </AddressProvider>
        </CartProvider>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
