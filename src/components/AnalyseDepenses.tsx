import React from 'react';
import { motion } from 'framer-motion';

const AnalyseDepenses: React.FC = () => {
  const transactions = [
    { id: 1, merchant: 'Carrefour', amount: -45.30, category: 'Alimentation', date: 'Aujourd\'hui', icon: '🛒', color: '#FF6F00' },
    { id: 2, merchant: 'Total', amount: -65.00, category: 'Transport', date: 'Hier', icon: '⛽', color: '#4CAF50' },
    { id: 3, merchant: 'Netflix', amount: -15.99, category: 'Loisirs', date: 'Il y a 2 jours', icon: '📺', color: '#9C27B0' },
    { id: 4, merchant: 'Salaire', amount: 3500.00, category: 'Revenus', date: 'Il y a 5 jours', icon: '💰', color: '#2E7D32' },
    { id: 5, merchant: 'McDonald\'s', amount: -12.50, category: 'Alimentation', date: 'Il y a 3 jours', icon: '🍔', color: '#FF6F00' },
    { id: 6, merchant: 'Uber', amount: -18.50, category: 'Transport', date: 'Il y a 4 jours', icon: '🚗', color: '#4CAF50' }
  ];

  const optimisations = [
    { 
      title: 'Réduire les dépenses alimentaires', 
      description: 'Vous dépensez 36% de votre budget en alimentation. Optez pour des marques distributeur.',
      economie: 135,
      color: '#FF6F00'
    },
    { 
      title: 'Optimiser vos trajets', 
      description: 'Utilisez les transports en commun plutôt que la voiture pour économiser jusqu\'à 40%.',
      economie: 130,
      color: '#4CAF50'
    },
    { 
      title: 'Réduire les abonnements', 
      description: 'Vous avez plusieurs abonnements similaires. Gardez seulement ceux que vous utilisez vraiment.',
      economie: 48,
      color: '#9C27B0'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-[#002D62] mb-2">Analyse des Dépenses</h2>
        <p className="text-gray-600">Détail de vos transactions et optimisations</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-3xl p-6 shadow-xl"
      >
        <h3 className="text-xl font-bold text-[#002D62] mb-4">Dernières transactions</h3>
        <div className="space-y-3">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${transaction.color}20` }}
                >
                  {transaction.icon}
                </motion.div>
                <div>
                  <p className="font-semibold text-gray-800">{transaction.merchant}</p>
                  <p className="text-sm text-gray-500">{transaction.category} • {transaction.date}</p>
                </div>
              </div>
              <motion.p
                className={`text-lg font-bold ${
                  transaction.amount > 0 ? 'text-[#2E7D32]' : 'text-red-500'
                }`}
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              >
                {transaction.amount > 0 ? '+' : ''}
                {transaction.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-br from-[#002D62] to-[#003d7a] rounded-3xl p-6 text-white shadow-xl"
      >
        <h3 className="text-xl font-bold mb-4">Optimisations suggérées</h3>
        <p className="text-blue-200 text-sm mb-6">
          Voici nos recommandations pour améliorer votre santé financière
        </p>
        <div className="space-y-4">
          {optimisations.map((opt, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-lg">{opt.title}</h4>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + index * 0.15, type: 'spring' }}
                  className="bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-bold"
                >
                  +{opt.economie}€
                </motion.div>
              </div>
              <p className="text-blue-100 text-sm">{opt.description}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-3 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                En savoir plus
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3 }}
        className="bg-white rounded-3xl p-6 shadow-xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#002D62]">Économies potentielles</h3>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
            className="text-3xl"
          >
            💡
          </motion.div>
        </div>
        <div className="text-center">
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.4, type: 'spring', stiffness: 200 }}
            className="text-4xl font-bold text-[#2E7D32] mb-2"
          >
            313€
          </motion.p>
          <p className="text-gray-600">
            Économies mensuelles possibles en suivant nos recommandations
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyseDepenses;
