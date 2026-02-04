
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PhaseOne from './components/PhaseOne';
import PhaseTwo from './components/PhaseTwo';

const App: React.FC = () => {
  const [phase, setPhase] = useState<1 | 2>(1);

  // Transition to Phase Two after a delay once "Yes" is clicked in Phase One
  const handleTransition = () => {
    setTimeout(() => {
      setPhase(2);
    }, 2500); // Give time for the "Knew you would say YES!!" animation
  };

  return (
    <div className="min-h-screen bg-[#C01010] flex items-center justify-center p-4 overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {phase === 1 ? (
          <motion.div
            key="phase1"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full max-w-2xl"
          >
            <PhaseOne onConfirm={handleTransition} />
          </motion.div>
        ) : (
          <motion.div
            key="phase2"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "backOut" }}
            className="w-full max-w-4xl"
          >
            <PhaseTwo />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
