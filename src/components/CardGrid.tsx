import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DestinationCard from './DestinationCard';
import { cardDestinations } from '../data/destinations';

interface CardGridProps {
  currentCardIndex: number;
  onCardExpand: (cardId: string) => void;
  isAnyCardExpanded: boolean;
}

const CardGrid: React.FC<CardGridProps & { transitionDuration?: number }> = ({ currentCardIndex, onCardExpand, isAnyCardExpanded, transitionDuration = 1.2 }) => {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const handleCardClick = (cardId: string) => {
    if (expandedCard === cardId) {
      setExpandedCard(null);
    } else {
      setExpandedCard(cardId);
      onCardExpand(cardId);
    }
  };

  const visibleCards = cardDestinations.slice(currentCardIndex, currentCardIndex + 4);
  
  return (
    <motion.div
      className="absolute right-6 top-1/2 -translate-y-1/2 z-20"
      animate={{
        x: isAnyCardExpanded ? -100 : 0,
        scale: isAnyCardExpanded ? 0.8 : 1,
      }}
      transition={{ duration: transitionDuration, ease: "easeInOut" }}
    >
      <div className="grid grid-cols-2 gap-4 w-80">
        <AnimatePresence mode="wait">
          {visibleCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ 
                delay: index * 0.1, 
                duration: transitionDuration * 0.75,
                ease: "easeOut"
              }}
            >
              <DestinationCard
                {...card}
                index={index}
                isExpanded={expandedCard === card.id}
                onExpand={() => handleCardClick(card.id)}
                delay={0.5}
                className="card-glow transition-all-custom"
                transitionDuration={transitionDuration}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default CardGrid;

interface DestinationCardProps {
  id: string;
  title: string;
  image: string;
  location: string;
  index: number;
  isExpanded?: boolean;
  onExpand?: () => void;
  delay?: number;
  className?: string;
  transitionDuration?: number;
}