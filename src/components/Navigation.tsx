import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentIndex: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  isExpanded: boolean;
}

const Navigation: React.FC<NavigationProps> = ({
  currentIndex,
  totalSlides,
  onPrevious,
  onNext,
  isExpanded,
}) => {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-6 z-30"
      animate={{
        y: isExpanded ? 20 : 0,
        opacity: isExpanded ? 0.7 : 1,
      }}
      transition={{ duration: 0.6 }}
    >
      <motion.button
        onClick={onPrevious}
        className="w-12 h-12 rounded-full border-2 border-white/30 backdrop-blur-sm bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/50 transition-all duration-300 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-200" />
      </motion.button>

      <div className="flex items-center space-x-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <motion.div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'w-8 bg-white'
                : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            animate={{
              width: index === currentIndex ? 32 : 8,
              backgroundColor: index === currentIndex ? '#ffffff' : '#ffffff66',
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      <motion.button
        onClick={onNext}
        className="w-12 h-12 rounded-full border-2 border-white/30 backdrop-blur-sm bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/50 transition-all duration-300 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-200" />
      </motion.button>
    </motion.div>
  );
};

export default Navigation;