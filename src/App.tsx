import React, { useState } from 'react';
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

  // Loading bar state
  const [loading, setLoading] = useState(false);

  // Simulate loading when card changes
  React.useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 1200); // slower, smoother
    return () => clearTimeout(timeout);
  }, [currentIndex]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-black transition-colors duration-1000 ease-in-out" style={{scrollBehavior: 'smooth'}}>
      {/* Loading Bar */}
      <div className="fixed top-0 left-0 w-full z-[999] pointer-events-none">
        <div
          className={`h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 transition-all duration-1000 ${loading ? 'w-full opacity-100' : 'w-0 opacity-0'}`}
          style={{ transitionProperty: 'width, opacity' }}
        />
      </div>
      <Header />
      
      <motion.div
        className="relative"
        animate={{
          filter: isExpanded ? 'blur(2px)' : 'blur(0px)',
        }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
      >
        <HeroSection currentIndex={currentIndex} isExpanded={isExpanded} />
      </motion.div>
      
      <CardGrid
        currentCardIndex={currentIndex}
        onCardExpand={expandCard}
        isAnyCardExpanded={isExpanded}
        transitionDuration={1.2}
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
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 pointer-events-none transition-all duration-1000 ease-in-out"
        animate={{
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
        style={{ pointerEvents: isExpanded ? 'auto' : 'none' }}
        onClick={() => expandCard('')}
      />
    </div>
  );
}

export default App;