import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartProvider';
import SvgDefs from './components/SvgDefs/SvgDefs';
import Landing from './pages/Landing';
import Home from './pages/Home';
import CartDrawer from './components/CartDrawer/CartDrawer';
import LiveRegion from './components/LiveRegion/LiveRegion';

// "/" is the landing page; "/home" is the main dashboard (the original page).
// Anything else goes back to the landing page.
export default function App() {
  return (
    <CartProvider>
      <SvgDefs />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <CartDrawer />
      <LiveRegion />
    </CartProvider>
  );
}
