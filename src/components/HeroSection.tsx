import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { destinations } from '../data/destinations';

interface HeroSectionProps {
  currentIndex: number;
  isExpanded: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ currentIndex, isExpanded }) => {
  const currentDestination = destinations[currentIndex];

  return (
    <motion.div
      className="relative h-screen w-full overflow-hidden"
      animate={{
        scale: isExpanded ? 1.05 : 1,
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div
        key={currentDestination.id}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${currentDestination.image})` }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"
        animate={{
          opacity: isExpanded ? 0.8 : 0.6,
        }}
        transition={{ duration: 0.6 }}
      />
      
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            className="max-w-2xl"
            animate={{
              x: isExpanded ? -50 : 0,
              y: isExpanded ? -30 : 0,
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <motion.div
              className="flex items-center space-x-2 mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <MapPin className="w-4 h-4 text-white/80" />
              <span className="text-white/90 text-sm tracking-wider font-medium">
                {currentDestination.location}
              </span>
            </motion.div>
            
            <motion.h1
              key={`title-${currentDestination.id}`}
              className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
            >
              {currentDestination.title}
            </motion.h1>
            
            <motion.p
              className="text-white/90 text-lg md:text-xl max-w-xl leading-relaxed mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {currentDestination.description}
            </motion.p>
            
            <motion.button
              className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-full text-white hover:bg-white/20 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-sm font-medium tracking-wide">DISCOVER LOCATION</span>
              <motion.div
                className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.3 }}
              >
                <MapPin className="w-3 h-3 text-white" />
              </motion.div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroSection;