import React from 'react';
import { motion } from 'framer-motion';

const BilanFinancier: React.FC = () => {
  const solde = 3247.50;
  const revenus = 3500;
  const depenses = 1252.50;
  const economie = revenus - depenses;
  const pourcentageEconomie = ((economie / revenus) * 100).toFixed(1);

  const categories = [
    { name: 'Alimentation', amount: 450, color: '#FF6F00', percentage: 36 },
    { name: 'Transport', amount: 320, color: '#4CAF50', percentage: 26 },
    { name: 'Loisirs', amount: 280, color: '#9C27B0', percentage: 22 },
    { name: 'Autres', amount: 202.50, color: '#00AEEF', percentage: 16 }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-[#002D62] mb-2">Bilan Financier</h2>
        <p className="text-gray-600">Vue d'ensemble de votre situation financière</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-br from-[#002D62] to-[#003d7a] rounded-3xl p-6 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-blue-200 text-sm mb-1">Solde actuel</p>
            <motion.h3
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="text-4xl font-bold"
            >
              {solde.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
            </motion.h3>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="text-5xl"
          >
            💳
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
          >
            <p className="text-blue-200 text-xs mb-1">Revenus</p>
            <p className="text-2xl font-bold text-green-300">
              +{revenus.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
          >
            <p className="text-blue-200 text-xs mb-1">Dépenses</p>
            <p className="text-2xl font-bold text-red-300">
              -{depenses.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
            </p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-3xl p-6 shadow-xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#002D62]">Économies du mois</h3>
          <span className="text-2xl font-bold text-[#2E7D32]">{pourcentageEconomie}%</span>
        </div>
        <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pourcentageEconomie}%` }}
            transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] rounded-full"
          />
        </div>
        <p className="text-center mt-2 text-gray-600 font-semibold">
          {economie.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })} économisés
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-3xl p-6 shadow-xl"
      >
        <h3 className="text-xl font-bold text-[#002D62] mb-4">Répartition des dépenses</h3>
        <div className="space-y-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="font-medium text-gray-700">{category.name}</span>
                </div>
                <span className="font-bold text-[#002D62]">
                  {category.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                </span>
              </div>
              <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${category.percentage}%` }}
                  transition={{ duration: 0.8, delay: 0.9 + index * 0.1 }}
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{ backgroundColor: category.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
        className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] rounded-3xl p-6 text-white shadow-xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm mb-1">Santé financière</p>
            <p className="text-2xl font-bold">Excellente</p>
          </div>
          <motion.div
            animate={{ rotate: [0, -20, 20, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
            className="text-5xl"
          >
            ✅
          </motion.div>
        </div>
        <p className="text-green-100 text-sm mt-2">
          Vous êtes sur la bonne voie ! Continuez ainsi.
        </p>
      </motion.div>
    </div>
  );
};

export default BilanFinancier;
