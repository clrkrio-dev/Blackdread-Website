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
import AdminDashboard from './pages/AdminDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import DashboardRedirect from './pages/DashboardRedirect';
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
            <Route
              path="/dashboard/customer"
              element={(
                <ProtectedRoute roles={['CUSTOMER']}>
                  <CustomerDashboard />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/dashboard/admin"
              element={(
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/dashboard/owner"
              element={(
                <ProtectedRoute roles={['OWNER']}>
                  <OwnerDashboard />
                </ProtectedRoute>
              )}
            />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/details" element={<DetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <CartDrawer />
          <LiveRegion />
        </BrowserRouter>
      </AuthProvider>
    </CartProvider>
  );
}
