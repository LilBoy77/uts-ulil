import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState(new Set());

  const handleAddToCart = (phone, quantity = 1) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === phone.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === phone.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...phone, quantity }];
    });
  };

  const handleUpdateCart = (phoneId, change) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === phoneId);
      if (existingItem) {
        const newQuantity = existingItem.quantity + change;
        if (newQuantity <= 0) {
          return prev.filter(item => item.id !== phoneId);
        }
        return prev.map(item =>
          item.id === phoneId
            ? { ...item, quantity: newQuantity }
            : item
        );
      }
      return prev;
    });
  };

  const handleRemoveFromCart = (phoneId) => {
    setCartItems(prev => prev.filter(item => item.id !== phoneId));
  };

  const handleToggleFavorite = (phoneId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(phoneId)) {
        newFavorites.delete(phoneId);
      } else {
        newFavorites.add(phoneId);
      }
      return newFavorites;
    });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <motion.div 
      className="min-h-screen bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Header 
        cartCount={cartCount}
        cartItems={cartItems}
        onUpdateCart={handleUpdateCart}
        onRemoveFromCart={handleRemoveFromCart}
      />
      <MainContent 
        onAddToCart={handleAddToCart}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />
      <Footer />
    </motion.div>
  );
}

export default App;