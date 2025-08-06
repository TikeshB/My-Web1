import React from 'react';
import { motion } from 'framer-motion';

interface PageIndicatorProps {
  currentPage: number;
  isExpanded: boolean;
}

const PageIndicator: React.FC<PageIndicatorProps> = ({ currentPage, isExpanded }) => {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-30"
      animate={{
        opacity: isExpanded ? 0.8 : 1,
        scale: isExpanded ? 0.9 : 1,
      }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="text-6xl font-light text-white/90 font-mono"
        animate={{
          y: isExpanded ? 10 : 0,
        }}
        transition={{ duration: 0.6 }}
      >
        {currentPage.toString().padStart(2, '0')}
      </motion.div>
    </motion.div>
  );
};

export default PageIndicator;