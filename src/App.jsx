import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Notification from './components/Notification';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import ShopPage from './pages/ShopPage';
import FeaturesPage from './pages/FeaturesPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
          <CartNotification />
        </div>
      </CartProvider>
    </Router>
  );
}

// Component to display cart notifications
function CartNotification() {
  const { notification, setNotification } = useCart();
  
  return (
    <Notification
      message={notification.message}
      type={notification.type}
      isVisible={notification.show}
      onClose={() => setNotification({ ...notification, show: false })}
    />
  );
}

export default App;
