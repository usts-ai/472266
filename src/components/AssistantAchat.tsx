import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AssistantAchat: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedProduct, setScannedProduct] = useState<any>(null);

  const alternatives = [
    { 
      name: 'Produit équivalent Carrefour', 
      price: 2.49, 
      originalPrice: 3.99, 
      economie: 1.50,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e4?w=400&h=400&fit=crop'
    },
    { 
      name: 'Alternative bio Leclerc', 
      price: 2.99, 
      originalPrice: 3.99, 
      economie: 1.00,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop'
    },
    { 
      name: 'Marque distributeur Auchan', 
      price: 1.99, 
      originalPrice: 3.99, 
      economie: 2.00,
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1604719312566-8912a92241c7?w=400&h=400&fit=crop'
    }
  ];

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScannedProduct({
        name: 'Produit scanné',
        price: 3.99,
        image: 'https://images.unsplash.com/photo-1604719312566-8912a92241c7?w=400&h=400&fit=crop'
      });
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-[#002D62] mb-2">Assistant d'Achat</h2>
        <p className="text-gray-600">Scannez un produit pour trouver des alternatives moins chères</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-br from-[#002D62] to-[#003d7a] rounded-3xl p-6 text-white shadow-2xl"
      >
        <div className="text-center mb-6">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            📷
          </motion.div>
          <h3 className="text-2xl font-bold mb-2">Scanner un produit</h3>
          <p className="text-blue-200 text-sm">
            Trouvez des alternatives moins chères en un instant
          </p>
        </div>

        <motion.button
          onClick={handleScan}
          disabled={isScanning}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-white text-[#002D62] py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
        >
          {isScanning ? 'Scan en cours...' : 'Lancer le scan'}
        </motion.button>

        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="text-5xl mb-4"
              >
                🔍
              </motion.div>
              <p className="text-blue-100">Analyse du produit en cours...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {scannedProduct && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-3xl p-6 shadow-xl"
          >
            <h3 className="text-xl font-bold text-[#002D62] mb-4">Produit scanné</h3>
            <div className="flex items-center space-x-4 mb-6">
              <img
                src={scannedProduct.image}
                alt={scannedProduct.name}
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div>
                <p className="font-semibold text-gray-800">{scannedProduct.name}</p>
                <p className="text-2xl font-bold text-[#002D62]">
                  {scannedProduct.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-bold text-[#002D62] mb-4">Alternatives moins chères</h4>
              <div className="space-y-4">
                {alternatives.map((alt, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gray-50 rounded-xl p-4 border-2 border-transparent hover:border-[#2E7D32] transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={alt.image}
                        alt={alt.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{alt.name}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-500">⭐ {alt.rating}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-[#2E7D32]">
                          {alt.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                        </p>
                        <p className="text-xs text-gray-500 line-through">
                          {alt.originalPrice.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                        </p>
                        <motion.p
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                          className="text-sm font-bold text-[#2E7D32] mt-1"
                        >
                          -{alt.economie.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!scannedProduct && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-6 shadow-xl"
        >
          <h3 className="text-xl font-bold text-[#002D62] mb-4">Recommandations du jour</h3>
          <div className="space-y-4">
            {[
              { title: 'Promotions Carrefour', description: 'Jusqu\'à -30% sur les produits bio', icon: '🏷️' },
              { title: 'Meilleur prix garanti', description: 'Nous comparons les prix en temps réel', icon: '💰' },
              { title: 'Alternatives durables', description: 'Découvrez des produits éco-responsables', icon: '🌱' }
            ].map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl cursor-pointer"
              >
                <div className="text-3xl">{rec.icon}</div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{rec.title}</p>
                  <p className="text-sm text-gray-600">{rec.description}</p>
                </div>
                <svg className="w-6 h-6 text-[#002D62]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] rounded-3xl p-6 text-white shadow-xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm mb-1">Économies totales ce mois</p>
            <motion.p
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
              className="text-3xl font-bold"
            >
              47.50€
            </motion.p>
          </div>
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
            className="text-5xl"
          >
            🎉
          </motion.div>
        </div>
        <p className="text-green-100 text-sm mt-2">
          Grâce à nos recommandations, vous avez économisé de l'argent !
        </p>
      </motion.div>
    </div>
  );
};

export default AssistantAchat;
