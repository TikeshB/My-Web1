import { useState, useCallback } from 'react';
import { AnimationState } from '../types';

export const useAnimation = (totalSlides: number) => {
  const [animationState, setAnimationState] = useState<AnimationState>({
    currentIndex: 0,
    isExpanded: false,
    expandedCard: null,
  });

  const nextSlide = useCallback(() => {
    setAnimationState(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % totalSlides,
      isExpanded: false,
      expandedCard: null,
    }));
  }, [totalSlides]);

  const previousSlide = useCallback(() => {
    setAnimationState(prev => ({
      ...prev,
      currentIndex: prev.currentIndex === 0 ? totalSlides - 1 : prev.currentIndex - 1,
      isExpanded: false,
      expandedCard: null,
    }));
  }, [totalSlides]);

  const expandCard = useCallback((cardId: string) => {
    setAnimationState(prev => ({
      ...prev,
      isExpanded: !prev.isExpanded,
      expandedCard: prev.expandedCard === cardId ? null : cardId,
    }));
  }, []);

  return {
    ...animationState,
    nextSlide,
    previousSlide,
    expandCard,
  };
};