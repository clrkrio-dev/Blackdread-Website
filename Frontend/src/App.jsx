import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartProvider';
import { AuthProvider } from './context/AuthProvider';
import SvgDefs from './components/SvgDefs/SvgDefs';
import Landing from './pages/landing/Landing';
import ShopPage from './pages/landing/Shop';
import DetailsPage from './pages/landing/Details';
import AboutPage from './pages/landing/About';
import ProductDetailsPage from './pages/landing/ProductDetails';
import LoginPage from './pages/auth/Login';
import RegisterPage from './pages/auth/Register';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CustomerOrders from './pages/customer/CustomerOrders';
import CustomerProfile from './pages/customer/CustomerProfile';
import CustomerShop from './pages/customer/CustomerShop';
import CustomerCategories from './pages/customer/CustomerCategories';
import CustomerWishlist from './pages/customer/CustomerWishlist';
import CustomerCart from './pages/customer/CustomerCart';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminInventory from './pages/admin/AdminInventory';
import AdminOrders from './pages/admin/AdminOrders';
import AdminPayments from './pages/admin/AdminPayments';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminSettings from './pages/admin/AdminSettings';
import AdminProfile from './pages/admin/AdminProfile';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import OwnerAnalytics from './pages/owner/OwnerAnalytics';
import OwnerOrders from './pages/owner/OwnerOrders';
import OwnerPayments from './pages/owner/OwnerPayments';
import OwnerCustomers from './pages/owner/OwnerCustomers';
import OwnerSettings from './pages/owner/OwnerSettings';
import OwnerProfile from './pages/owner/OwnerProfile';
import DashboardRedirect from './pages/dashboard/DashboardRedirect';
import LogoutPage from './pages/auth/Logout';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import CartDrawer from './components/CartDrawer/CartDrawer';
import LiveRegion from './components/LiveRegion/LiveRegion';

// "/" is the landing page. Each role has its own dashboard base and pages,
// guarded to that single role (wrong role -> own dashboard via /home):
//   CUSTOMER -> /dashboard/customer/*
//   ADMIN    -> /admin/*
//   OWNER    -> /dashboard/owner/*
// Public pages (shop/details/about) and auth pages stay accessible to all.
export default function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <SvgDefs />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route
              path="/home"
              element={(
                <ProtectedRoute>
                  <DashboardRedirect />
                </ProtectedRoute>
              )}
            />

            {/* CUSTOMER only */}
            <Route path="/dashboard/customer" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerDashboard /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/shop" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerShop /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/categories" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerCategories /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/wishlist" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerWishlist /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/cart" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerCart /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/orders" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerOrders /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/profile" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerProfile /></ProtectedRoute>)} />

            {/* ADMIN only */}
            <Route path="/admin" element={(<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>)} />
            <Route path="/admin/products" element={(<ProtectedRoute roles={['ADMIN']}><AdminProducts /></ProtectedRoute>)} />
            <Route path="/admin/categories" element={(<ProtectedRoute roles={['ADMIN']}><AdminCategories /></ProtectedRoute>)} />
            <Route path="/admin/inventory" element={(<ProtectedRoute roles={['ADMIN']}><AdminInventory /></ProtectedRoute>)} />
            <Route path="/admin/orders" element={(<ProtectedRoute roles={['ADMIN']}><AdminOrders /></ProtectedRoute>)} />
            <Route path="/admin/payments" element={(<ProtectedRoute roles={['ADMIN']}><AdminPayments /></ProtectedRoute>)} />
            <Route path="/admin/customers" element={(<ProtectedRoute roles={['ADMIN']}><AdminCustomers /></ProtectedRoute>)} />
            <Route path="/admin/analytics" element={(<ProtectedRoute roles={['ADMIN']}><AdminAnalytics /></ProtectedRoute>)} />
            <Route path="/admin/settings" element={(<ProtectedRoute roles={['ADMIN']}><AdminSettings /></ProtectedRoute>)} />
            <Route path="/admin/profile" element={(<ProtectedRoute roles={['ADMIN']}><AdminProfile /></ProtectedRoute>)} />

            {/* OWNER only */}
            <Route path="/dashboard/owner" element={(<ProtectedRoute roles={['OWNER']}><OwnerDashboard /></ProtectedRoute>)} />
            <Route path="/dashboard/owner/analytics" element={(<ProtectedRoute roles={['OWNER']}><OwnerAnalytics /></ProtectedRoute>)} />
            <Route path="/dashboard/owner/orders" element={(<ProtectedRoute roles={['OWNER']}><OwnerOrders /></ProtectedRoute>)} />
            <Route path="/dashboard/owner/payments" element={(<ProtectedRoute roles={['OWNER']}><OwnerPayments /></ProtectedRoute>)} />
            <Route path="/dashboard/owner/customers" element={(<ProtectedRoute roles={['OWNER']}><OwnerCustomers /></ProtectedRoute>)} />
            <Route path="/dashboard/owner/settings" element={(<ProtectedRoute roles={['OWNER']}><OwnerSettings /></ProtectedRoute>)} />
            <Route path="/dashboard/owner/profile" element={(<ProtectedRoute roles={['OWNER']}><OwnerProfile /></ProtectedRoute>)} />

            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/details" element={<DetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/logout" element={<LogoutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <CartDrawer />
          <LiveRegion />
        </BrowserRouter>
      </AuthProvider>
    </CartProvider>
  );
}
