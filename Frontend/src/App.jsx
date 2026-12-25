import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartProvider';
import { AuthProvider } from './context/AuthProvider';
import SvgDefs from './components/SvgDefs/SvgDefs';
import Landing from './pages/Landing';
import ShopPage from './pages/Shop';
import DetailsPage from './pages/Details';
import AboutPage from './pages/About';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import CustomerDashboard from './pages/CustomerDashboard';
import CustomerOrders from './pages/CustomerOrders';
import CustomerProfile from './pages/CustomerProfile';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminInventory from './pages/admin/AdminInventory';
import AdminOrders from './pages/admin/AdminOrders';
import AdminPayments from './pages/admin/AdminPayments';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminSettings from './pages/admin/AdminSettings';
import AdminProfile from './pages/admin/AdminProfile';
import OwnerDashboard from './pages/OwnerDashboard';
import OwnerProfile from './pages/OwnerProfile';
import DashboardRedirect from './pages/DashboardRedirect';
import LogoutPage from './pages/Logout';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import CartDrawer from './components/CartDrawer/CartDrawer';
import LiveRegion from './components/LiveRegion/LiveRegion';

// "/" is the landing page. "/home" redirects to the signed-in user's
// role dashboard (customer/admin/owner). Public pages and auth pages remain
// accessible; role dashboards are protected by RBAC.
export default function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <SvgDefs />
        {/* the drawer and live region sit inside the router too: the drawer's
            "Browse Drop 01" button is a router link (to="/shop") */}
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
            <Route path="/dashboard/customer" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerDashboard /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/orders" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerOrders /></ProtectedRoute>)} />
            <Route path="/dashboard/customer/profile" element={(<ProtectedRoute roles={['CUSTOMER']}><CustomerProfile /></ProtectedRoute>)} />
            <Route path="/dashboard/admin" element={<Navigate to="/admin" replace />} />
            <Route path="/admin" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminDashboard /></ProtectedRoute>)} />
            <Route path="/admin/products" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminProducts /></ProtectedRoute>)} />
            <Route path="/admin/categories" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminCategories /></ProtectedRoute>)} />
            <Route path="/admin/inventory" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminInventory /></ProtectedRoute>)} />
            <Route path="/admin/orders" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminOrders /></ProtectedRoute>)} />
            <Route path="/admin/payments" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminPayments /></ProtectedRoute>)} />
            <Route path="/admin/customers" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminCustomers /></ProtectedRoute>)} />
            <Route path="/admin/analytics" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminAnalytics /></ProtectedRoute>)} />
            <Route path="/admin/settings" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminSettings /></ProtectedRoute>)} />
            <Route path="/admin/profile" element={(<ProtectedRoute roles={['ADMIN', 'OWNER']}><AdminProfile /></ProtectedRoute>)} />
            <Route path="/dashboard/owner" element={(<ProtectedRoute roles={['OWNER']}><OwnerDashboard /></ProtectedRoute>)} />
            <Route path="/dashboard/owner/profile" element={(<ProtectedRoute roles={['OWNER']}><OwnerProfile /></ProtectedRoute>)} />
            <Route path="/shop" element={<ShopPage />} />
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
