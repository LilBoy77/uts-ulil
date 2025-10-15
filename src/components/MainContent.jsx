import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Heart, MessageCircle, Plus, Minus, X, Star, ShoppingBag } from 'lucide-react';
import { phones } from '../data/phones';

const MainContent = ({ onAddToCart, favorites, onToggleFavorite }) => {
  const [selectedPhone, setSelectedPhone] = useState(null);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [comments, setComments] = useState({});
  const [quantities, setQuantities] = useState({});
  const [newComment, setNewComment] = useState('');

  // Fungsi yang sudah diperbaiki
  const handleInfoClick = (phone) => {
    setSelectedPhone(phone);
    setIsInfoModalOpen(true);
  };

  const handleCommentClick = (phone) => {
    setSelectedPhone(phone);
    setIsCommentModalOpen(true);
  };

  const handleAddComment = () => {
    if (newComment.trim() && selectedPhone) {
      setComments(prev => ({
        ...prev,
        [selectedPhone.id]: [...(prev[selectedPhone.id] || []), {
          id: Date.now(),
          text: newComment,
          timestamp: new Date().toLocaleDateString('id-ID')
        }]
      }));
      setNewComment('');
    }
  };

  const handleAddToCart = (phoneId) => {
    const phone = phones.find(p => p.id === phoneId);
    setQuantities(prev => {
      const newQuantity = (prev[phoneId] || 0) + 1;
      onAddToCart(phone, 1);
      return {
        ...prev,
        [phoneId]: newQuantity
      };
    });
  };

  const handleQuantityChange = (phoneId, change) => {
    setQuantities(prev => {
      const current = prev[phoneId] || 0;
      const newQuantity = Math.max(0, current + change);
      
      if (change > 0) {
        const phone = phones.find(p => p.id === phoneId);
        onAddToCart(phone, 1);
      }
      
      return {
        ...prev,
        [phoneId]: newQuantity
      };
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      y: 20, 
      opacity: 0 
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-bold mb-6"
            >
              Temukan Smartphone
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Impian Anda
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
            >
              Jelajahi koleksi handphone terbaru dengan teknologi paling mutakhir
            </motion.p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Koleksi <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Handphone</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pilihan Terbaik Store Handphone untuk Anda
            </p>
          </motion.div>

          {/* Product Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {phones.map((phone) => (
              <motion.div
                key={phone.id}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group"
                whileHover={{ y: -5 }}
              >
                {/* Image Section */}
                <div className="relative overflow-hidden">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {phone.category}
                    </span>
                    <div className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{phone.rating}</span>
                    </div>
                  </div>

                  {/* Favorite Button */}
                  <motion.button
                    onClick={() => onToggleFavorite(phone.id)}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${
                      favorites.has(phone.id)
                        ? 'bg-red-500 text-white shadow-lg'
                        : 'bg-white/80 text-gray-600 hover:bg-white'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart 
                      className="w-4 h-4" 
                      fill={favorites.has(phone.id) ? 'currentColor' : 'none'}
                    />
                  </motion.button>
                </div>

                {/* Content Section */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
                    {phone.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">{phone.brand}</p>
                  <p className="text-gray-700 mb-3 line-clamp-2 text-sm">
                    {phone.description}
                  </p>
                  
                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl font-bold text-green-600">
                      Rp {phone.price.toLocaleString('id-ID')}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <motion.button
                        onClick={() => handleInfoClick(phone)}
                        className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Info className="w-4 h-4" />
                      </motion.button>

                      <motion.button
                        onClick={() => handleCommentClick(phone)}
                        className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <MessageCircle className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <motion.button
                        onClick={() => handleQuantityChange(phone.id, -1)}
                        className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors disabled:opacity-30"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        disabled={!quantities[phone.id]}
                      >
                        <Minus className="w-3 h-3" />
                      </motion.button>
                      
                      <span className="text-sm font-semibold min-w-6 text-center">
                        {quantities[phone.id] || 0}
                      </span>
                      
                      <motion.button
                        onClick={() => handleAddToCart(phone.id)}
                        className="p-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors flex items-center gap-1"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Plus className="w-3 h-3" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Comments Count */}
                  {comments[phone.id] && (
                    <motion.div 
                      className="mt-3 text-sm text-gray-500 flex items-center gap-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{comments[phone.id].length} komentar</span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Info Modal */}
      <AnimatePresence>
        {isInfoModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
            >
              {selectedPhone && (
                <>
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800">Detail Produk</h2>
                    <motion.button
                      onClick={() => setIsInfoModalOpen(false)}
                      className="text-gray-500 hover:text-gray-700 transition-colors"
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.button>
                  </div>
                  
                  <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Image Section */}
                      <div className="relative">
                        <img
                          src={selectedPhone.image}
                          alt={selectedPhone.name}
                          className="w-full h-80 object-cover rounded-xl shadow-lg"
                        />
                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {selectedPhone.category}
                          </span>
                          <div className="bg-yellow-500 text-white px-2 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            <span>{selectedPhone.rating}/5.0</span>
                          </div>
                        </div>
                      </div>

                      {/* Info Section */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-3xl font-bold text-gray-800 mb-2">{selectedPhone.name}</h3>
                          <p className="text-lg text-gray-600 mb-4">{selectedPhone.brand}</p>
                          <div className="flex items-center gap-4 mb-4">
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                              Stok Tersedia
                            </span>
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                              Garansi 1 Tahun
                            </span>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-3">Deskripsi Produk</h4>
                          <p className="text-gray-700 leading-relaxed">{selectedPhone.description}</p>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-3">Warna Tersedia</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedPhone.colors.map((color, index) => (
                              <span
                                key={index}
                                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm border-2 border-transparent hover:border-blue-500 cursor-pointer transition-all"
                              >
                                {color}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-gray-200 pt-6">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-2xl font-bold text-gray-800">Harga:</span>
                            <span className="text-3xl font-bold text-green-600">
                              Rp {selectedPhone.price.toLocaleString('id-ID')}
                            </span>
                          </div>
                          
                          <div className="flex gap-3">
                            <motion.button
                              onClick={() => onToggleFavorite(selectedPhone.id)}
                              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                                favorites.has(selectedPhone.id)
                                  ? 'bg-red-500 text-white hover:bg-red-600'
                                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <Heart 
                                className="w-5 h-5 inline mr-2" 
                                fill={favorites.has(selectedPhone.id) ? 'currentColor' : 'none'}
                              />
                              {favorites.has(selectedPhone.id) ? 'Disukai' : 'Suka'}
                            </motion.button>
                            
                            <motion.button
                              onClick={() => handleAddToCart(selectedPhone.id)}
                              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <ShoppingBag className="w-5 h-5 mr-2" />
                              Tambah ke Keranjang
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comment Modal */}
      <AnimatePresence>
        {isCommentModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
            >
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-800">
                  Komentar untuk {selectedPhone?.name}
                </h2>
                <motion.button
                  onClick={() => {
                    setIsCommentModalOpen(false);
                    setNewComment('');
                  }}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
              <div className="p-6">
                {selectedPhone && (
                  <div className="space-y-4">
                    {/* Add Comment Form */}
                    <div className="space-y-3">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Tulis komentar Anda tentang produk ini..."
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows="3"
                      />
                      <motion.button
                        onClick={handleAddComment}
                        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full font-semibold"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Tambah Komentar
                      </motion.button>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      <h4 className="text-lg font-semibold text-gray-800">
                        Komentar ({comments[selectedPhone.id]?.length || 0})
                      </h4>
                      {comments[selectedPhone.id]?.map((comment) => (
                        <motion.div
                          key={comment.id}
                          className="bg-gray-50 p-3 rounded-lg border border-gray-200"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                        >
                          <p className="text-gray-700">{comment.text}</p>
                          <p className="text-gray-500 text-sm mt-1">{comment.timestamp}</p>
                        </motion.div>
                      ))}
                      {!comments[selectedPhone.id]?.length && (
                        <p className="text-gray-500 text-center py-4">Belum ada komentar</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MainContent;