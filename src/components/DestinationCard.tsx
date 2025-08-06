import React from 'react';
import { motion } from 'framer-motion';

interface DestinationCardProps {
  id: string; // id is used for key and animation, so keep it in props for future extensibility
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

const DestinationCard: React.FC<DestinationCardProps> = ({ 
  id, 
  title, 
  image, 
  location, 
  index,
  isExpanded = false,
  onExpand,
  delay = 0,
  className = '',
  transitionDuration = 1.2
}) => {
  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden cursor-pointer group ${
        isExpanded ? 'col-span-2 row-span-2' : ''
      } ${className}`}
      style={{ aspectRatio: isExpanded ? '16/10' : '4/5' }}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        scale: isExpanded ? 1.02 : 1,
        zIndex: isExpanded ? 10 : 1
      }}
      transition={{ 
        delay: delay + index * 0.1, 
        duration: transitionDuration, 
        ease: "easeOut" 
      }}
      whileHover={{ 
        scale: isExpanded ? 1.02 : 1.05, 
        y: isExpanded ? 0 : -10,
        transition: { duration: 0.5 }
      }}
      onClick={onExpand}
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
        animate={{
          scale: isExpanded ? 1.1 : 1,
        }}
        transition={{ duration: 0.6 }}
      />
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
        animate={{
          opacity: isExpanded ? 0.9 : 0.7,
        }}
        transition={{ duration: 0.4 }}
      />
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <motion.div
          animate={{
            y: isExpanded ? -20 : 0,
          }}
          transition={{ duration: 0.6 }}
        >
          <motion.h3
            className={`font-bold text-white mb-2 ${
              isExpanded ? 'text-3xl md:text-4xl' : 'text-lg'
            }`}
            animate={{
              fontSize: isExpanded ? '2rem' : '1.125rem',
            }}
            transition={{ duration: 0.4 }}
          >
            {title}
          </motion.h3>
          
          <motion.p
            className={`text-white/90 font-medium ${
              isExpanded ? 'text-lg' : 'text-sm'
            }`}
            animate={{
              fontSize: isExpanded ? '1.125rem' : '0.875rem',
            }}
            transition={{ duration: 0.4 }}
          >
            {location}
          </motion.p>
        </motion.div>
      </div>
      
      <motion.div
        className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={{
          opacity: isExpanded ? 0.1 : 0,
        }}
      />
    </motion.div>
  );
};

export default DestinationCard;