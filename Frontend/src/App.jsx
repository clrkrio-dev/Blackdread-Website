import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartProvider';
import SvgDefs from './components/SvgDefs/SvgDefs';
import Landing from './pages/Landing';
import Home from './pages/Home';
import ShopPage from './pages/Shop';
import DetailsPage from './pages/Details';
import AboutPage from './pages/About';
import LoginPage from './pages/Login';
import CartDrawer from './components/CartDrawer/CartDrawer';
import LiveRegion from './components/LiveRegion/LiveRegion';

// "/" is the landing page, "/home" is the main dashboard, and shop / details /
// about / login also have their own separate pages. Anything else goes back to the landing page.
export default function App() {
  return (
    <CartProvider>
      <SvgDefs />
      {/* the drawer and live region sit inside the router too: the drawer's
          "Browse Drop 01" button is a router link (to="/shop") */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/details" element={<DetailsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CartDrawer />
        <LiveRegion />
      </BrowserRouter>
    </CartProvider>
  );
}
