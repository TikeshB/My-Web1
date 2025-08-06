import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CardGrid from './components/CardGrid';
import Navigation from './components/Navigation';
import PageIndicator from './components/PageIndicator';
import { useAnimation } from './hooks/useAnimation';
import { destinations } from './data/destinations';

function App() {
  const {
    currentIndex,
    isExpanded,
    expandedCard,
    nextSlide,
    previousSlide,
    expandCard,
  } = useAnimation(destinations.length);

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <Header />
      
      <motion.div
        className="relative"
        animate={{
          filter: isExpanded ? 'blur(2px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.6 }}
      >
        <HeroSection currentIndex={currentIndex} isExpanded={isExpanded} />
      </motion.div>
      
      <CardGrid
        currentCardIndex={currentIndex}
        onCardExpand={expandCard}
        isAnyCardExpanded={isExpanded}
      />
      
      <Navigation
        currentIndex={currentIndex}
        totalSlides={destinations.length}
        onPrevious={previousSlide}
        onNext={nextSlide}
        isExpanded={isExpanded}
      />
      
      <PageIndicator
        currentPage={currentIndex + 1}
        isExpanded={isExpanded}
      />
      
      {/* Expanded Card Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 pointer-events-none"
        animate={{
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.6 }}
        style={{ pointerEvents: isExpanded ? 'auto' : 'none' }}
        onClick={() => expandCard('')}
      />
    </div>
  );
}

export default App;