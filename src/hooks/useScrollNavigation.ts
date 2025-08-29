import { useEffect, useRef, useState } from 'react';

interface UseScrollNavigationProps {
  totalFeatures: number;
  activeFeature: number;
  setActiveFeature: (index: number) => void;
  offset?: number;
}

export const useScrollNavigation = ({ 
  totalFeatures, 
  activeFeature, 
  setActiveFeature 
}: UseScrollNavigationProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check if container is in sticky position
      const stickyThreshold = windowHeight * 0.1;
      const isInStickyRange = rect.top <= stickyThreshold && rect.bottom >= windowHeight - stickyThreshold;
      
      setIsSticky(isInStickyRange);
      
      if (isInStickyRange) {
        // Calculate scroll progress within the sticky area
        const stickyHeight = container.offsetHeight - windowHeight;
        const scrollProgress = Math.abs(rect.top - stickyThreshold) / stickyHeight;
        
        // Map scroll progress to feature index
        const newFeatureIndex = Math.min(
          Math.floor(scrollProgress * totalFeatures),
          totalFeatures - 1
        );
        
        if (newFeatureIndex !== activeFeature && newFeatureIndex >= 0) {
          setActiveFeature(newFeatureIndex);
        }
      }
    };

    let ticking = false;
    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', requestTick);
    };
  }, [totalFeatures, activeFeature, setActiveFeature]);

  return { containerRef, isSticky };
};