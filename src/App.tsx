import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { CartConflictModal } from './components/cart/CartConflictModal';
import { AuthModal } from './components/auth/AuthModal';
import { LocationModal } from './components/location/LocationModal';
import { Home } from './pages/Home';
import { RestaurantDetail } from './pages/RestaurantDetail';
import { Checkout } from './pages/Checkout';
import { Tracking } from './pages/Tracking';

export default function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <CartProvider>
          <Router>
            {/* Main Routes */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/restaurant/:id" element={<RestaurantDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/tracking" element={<Tracking />} />
            </Routes>

            {/* Global Modals */}
            <CartConflictModal />
            <AuthModal />
            <LocationModal />
          </Router>
        </CartProvider>
      </LocationProvider>
    </AuthProvider>
  );
}
