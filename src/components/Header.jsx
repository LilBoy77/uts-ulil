import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Phone, Search, Sparkles, X, Zap, Clock, Tag } from 'lucide-react';
import { useState, useEffect } from 'react';
import CartModal from './CartModal';

const Header = ({ cartCount, cartItems, onUpdateCart, onRemoveFromCart }) => {
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 100], [0, -100]);
  const headerOpacity = useTransform(scrollY, [0, 50], [1, 0]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showAd, setShowAd] = useState(true);
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // 24 hours in seconds

  // Countdown timer untuk iklan
  useEffect(() => {
    if (!showAd) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showAd]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Promo Bar */}
      <AnimatePresence>
        {showAd && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white overflow-hidden"
          >
            <div className="container mx-auto px-4 py-2">
              <div className="flex items-center justify-between">
                {/* Promo Content */}
                <div className="flex items-center space-x-4 flex-1">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      repeatType: "reverse" 
                    }}
                    className="flex items-center space-x-2"
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span className="font-bold text-sm">FLASH SALE!</span>
                  </motion.div>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <motion.span 
                      className="flex items-center space-x-1"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Tag className="w-3 h-3" />
                      <span>Diskon hingga 50%</span>
                    </motion.span>
                    
                    <motion.span 
                      className="flex items-center space-x-1 bg-black/20 px-2 py-1 rounded-full"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Clock className="w-3 h-3" />
                      <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
                    </motion.span>
                    
                    <span>Gratis Ongkir + Cashback 10%</span>
                  </div>
                </div>

                {/* Close Button */}
                <motion.button
                  onClick={() => setShowAd(false)}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-3 h-3" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.header 
        className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-40 border-b border-gray-100"
        style={{ y: headerY, opacity: headerOpacity }}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="relative"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Phone className="w-8 h-8 text-blue-600" />
                <motion.div
                  className="absolute -top-1 -right-1"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <Sparkles className="w-4 h-4 text-yellow-500 fill-current" />
                </motion.div>
              </motion.div>
              <div className="flex flex-col">
                <motion.h1 
                  className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                >
                  PhoneStore
                </motion.h1>
                <motion.p 
                  className="text-xs text-gray-500 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Premium Smartphones
                </motion.p>
              </div>
            </motion.div>

            {/* Search Bar dengan Iklan Mini */}
            <motion.div 
              className="flex-1 max-w-lg mx-8 relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="relative">
                <motion.input
                  type="text"
                  placeholder="Cari iPhone 15, Samsung S24, dll..."
                  className="w-full px-6 py-3 bg-gray-100 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-300 placeholder-gray-500 pr-32"
                  whileFocus={{ scale: 1.02 }}
                />
                <Search className="absolute right-28 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                
                {/* Mini Promo Badge */}
                <motion.div
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      background: ["linear-gradient(45deg, #10B981, #059669)", "linear-gradient(45deg, #059669, #047857)", "linear-gradient(45deg, #047857, #10B981)"]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Tag className="w-3 h-3" />
                    <span>PROMO</span>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Actions dengan Notifikasi Promo */}
            <motion.div 
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {/* Cart dengan Promo Indicator */}
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
              >
                <motion.button
                  onClick={() => setIsCartOpen(true)}
                  className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-2xl shadow-lg relative overflow-hidden group"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ShoppingCart className="w-6 h-6 relative z-10" />
                  
                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.8 }}
                  />
                  
                  {/* Promo Dot */}
                  {cartCount === 0 && (
                    <motion.div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white shadow-lg"
                      animate={{ 
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.7, 1]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity 
                      }}
                    />
                  )}
                </motion.button>
                
                {cartCount > 0 && (
                  <motion.span 
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center font-bold shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.2 }}
                    key={cartCount}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.div>

              {/* Special Offer Badge */}
              <motion.div
                className="hidden lg:flex items-center space-x-2 bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-2 rounded-xl shadow-lg"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Zap className="w-4 h-4 fill-current" />
                </motion.div>
                <div className="text-sm">
                  <div className="font-bold">SPECIAL OFFER</div>
                  <div className="text-xs opacity-90">Buy 2 Get 1</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Quick Categories dengan Promo Tags */}
          <motion.div
            className="flex justify-center space-x-6 mt-4 pt-4 border-t border-gray-100"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {[
              { name: 'Flagship', promo: 'NEW', color: 'bg-purple-500' },
              { name: 'Gaming', promo: 'HOT', color: 'bg-red-500' },
              { name: 'Budget', promo: 'SALE', color: 'bg-green-500' },
              { name: 'Camera', promo: 'TRENDING', color: 'bg-blue-500' }
            ].map((category) => (
              <motion.button
                key={category.name}
                className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 font-medium px-4 py-2 rounded-xl hover:bg-blue-50 transition-all group relative"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{category.name}</span>
                <motion.span
                  className={`text-xs text-white px-2 py-1 rounded-full ${category.color} shadow-sm`}
                  whileHover={{ scale: 1.1 }}
                >
                  {category.promo}
                </motion.span>
                
                {/* Hover Effect */}
                <motion.div
                  className="absolute inset-0 border-2 border-blue-500 rounded-xl opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Progress Bar dengan Warna Promo */}
        <motion.div
          className="h-1 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full"
          style={{
            scaleX: useTransform(scrollY, [0, 300], [0, 1]),
          }}
          transition={{ type: "spring", damping: 30 }}
        />
      </motion.header>

      {/* Cart Modal */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={onUpdateCart}
        onRemoveItem={onRemoveFromCart}
      />
    </>
  );
};

export default Header;