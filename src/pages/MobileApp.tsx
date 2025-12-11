import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import BilanFinancier from '../components/BilanFinancier';
import AnalyseDepenses from '../components/AnalyseDepenses';
import AssistantAchat from '../components/AssistantAchat';
import NavigationBottom from '../components/NavigationBottom';

const MobileApp: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'bilan' | 'depenses' | 'assistant'>('bilan');

  const sections = {
    bilan: <BilanFinancier />,
    depenses: <AnalyseDepenses />,
    assistant: <AssistantAchat />
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="pb-24"
        >
          {sections[activeSection]}
        </motion.div>
      </AnimatePresence>

      <NavigationBottom 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
    </div>
  );
};

export default MobileApp;
