import { motion } from 'framer-motion';
import { Heart, Mail, Github, Phone, MapPin, Clock, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <motion.footer 
      className="bg-gray-900 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Phone className="w-8 h-8 text-blue-400" />
              </motion.div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                PhoneStore
              </h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Temukan smartphone terbaik dengan teknologi terkini dan harga terbaik. 
              Kualitas premium dengan pelayanan terpercaya sejak 2020.
            </p>
            <motion.div 
              className="flex items-center space-x-2 text-gray-400 mb-2"
              whileHover={{ color: "#ffffff" }}
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Garansi Resmi 1 Tahun</span>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <div className="space-y-3">
              {[
                'Tentang Kami',
                'Katalog Produk', 
                'Kategori',
                'Promo & Diskon',
                'Blog & News',
                'Karir'
              ].map((link) => (
                <motion.a
                  key={link}
                  href="#"
                  className="block text-gray-400 hover:text-blue-400 transition-colors text-sm"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-white">Kategori</h4>
            <div className="space-y-3">
              {[
                'Flagship Series',
                'Gaming Phones',
                'Mid-range',
                'Budget Friendly',
                'Camera Focus',
                'Business Series'
              ].map((category) => (
                <motion.a
                  key={category}
                  href="#"
                  className="block text-gray-400 hover:text-green-400 transition-colors text-sm"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {category}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact & Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-white">Kontak & Info</h4>
            <div className="space-y-4">
              {/* Address */}
              <motion.div 
                className="flex items-start space-x-3 text-gray-400"
                whileHover={{ color: "#ffffff" }}
              >
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">Jl. Teknologi No. 123</p>
                  <p className="text-sm">Jakarta Selatan, 12540</p>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div 
                className="flex items-start space-x-3 text-gray-400"
                whileHover={{ color: "#ffffff" }}
              >
                <Clock className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">Senin - Minggu: 09:00 - 21:00</p>
                  <p className="text-sm">Support 24/7 Online</p>
                </div>
              </motion.div>

              {/* Contact */}
              <motion.div 
                className="flex items-start space-x-3 text-gray-400"
                whileHover={{ color: "#ffffff" }}
              >
                <Mail className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">hello@phonestore.com</p>
                  <p className="text-sm">+62 812 3456 7890</p>
                </div>
              </motion.div>

              {/* Social Media */}
              <div className="flex space-x-4 pt-2">
                {[
                  { icon: Mail, color: "text-blue-400", href: "mailto:hello@phonestore.com" },
                  { icon: Github, color: "text-gray-400", href: "https://github.com" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ${social.color} hover:text-white`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h4 className="text-xl font-bold mb-2">Dapatkan Update Terbaru</h4>
              <p className="text-gray-400 text-sm">
                Dapatkan informasi promo, produk baru, dan tips teknologi langsung ke email Anda.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 flex-1 min-w-64"
              />
              <motion.button
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <motion.div 
        className="border-t border-gray-800 bg-gray-950 py-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <span>&copy; 2025 PhoneStore. All rights reserved.</span>
              <div className="hidden md:flex items-center space-x-4">
                <motion.a 
                  href="#"
                  className="hover:text-white transition-colors"
                  whileHover={{ y: -1 }}
                >
                  Privacy Policy
                </motion.a>
                <motion.a 
                  href="#"
                  className="hover:text-white transition-colors"
                  whileHover={{ y: -1 }}
                >
                  Terms of Service
                </motion.a>
                <motion.a 
                  href="#"
                  className="hover:text-white transition-colors"
                  whileHover={{ y: -1 }}
                >
                  Sitemap
                </motion.a>
              </div>
            </div>

            {/* Made with love */}
            <motion.div 
              className="flex items-center space-x-2 text-gray-400 text-sm"
              whileHover={{ scale: 1.05 }}
            >
              <span>Made with</span>
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                <Heart className="w-4 h-4 text-red-500 fill-current" />
              </motion.div>
              <span>by UTS React Fundamental 2025</span>
            </motion.div>

            {/* Mobile Links */}
            <div className="flex md:hidden items-center space-x-4 text-xs text-gray-500">
              <motion.a 
                href="#"
                className="hover:text-white transition-colors"
                whileHover={{ y: -1 }}
              >
                Privacy
              </motion.a>
              <motion.a 
                href="#"
                className="hover:text-white transition-colors"
                whileHover={{ y: -1 }}
              >
                Terms
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Support Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <motion.button
          className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <Phone className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;