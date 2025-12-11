import React from 'react';
import { motion } from 'framer-motion';

interface NavigationBottomProps {
  activeSection: 'bilan' | 'depenses' | 'assistant';
  setActiveSection: (section: 'bilan' | 'depenses' | 'assistant') => void;
}

const NavigationBottom: React.FC<NavigationBottomProps> = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'bilan' as const, label: 'Bilan', icon: '📊' },
    { id: 'depenses' as const, label: 'Dépenses', icon: '💰' },
    { id: 'assistant' as const, label: 'Assistant', icon: '🛒' }
  ];

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t border-gray-200 z-50"
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-around items-center py-3">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className="flex flex-col items-center space-y-1 px-4 py-2 rounded-lg transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={{
                  scale: activeSection === item.id ? 1.2 : 1,
                  rotate: activeSection === item.id ? [0, -10, 10, -10, 0] : 0
                }}
                transition={{ duration: 0.3 }}
                className="text-2xl"
              >
                {item.icon}
              </motion.div>
              <span
                className={`text-xs font-medium ${
                  activeSection === item.id
                    ? 'text-[#002D62]'
                    : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-[#002D62] rounded-t-full"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default NavigationBottom;
