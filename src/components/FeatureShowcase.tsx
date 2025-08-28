import { useState, useCallback } from "react";
import { IPhoneMockup } from "./IPhoneMockup";
import { FeatureNavigation } from "./FeatureNavigation";
import { featuresData } from "@/data/featuresData";
import { useScrollNavigation } from "@/hooks/useScrollNavigation";

export const FeatureShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const { containerRef, isSticky } = useScrollNavigation({
    totalFeatures: featuresData.length,
    activeFeature,
    setActiveFeature: (index) => handleFeatureChange(index)
  });

  const handleFeatureChange = useCallback((newIndex: number) => {
    if (newIndex === activeFeature) return;
    
    setIsAnimating(true);
    
    // Brief animation delay for smooth transition
    setTimeout(() => {
      setActiveFeature(newIndex);
      setTimeout(() => setIsAnimating(false), 50);
    }, 150);
  }, [activeFeature]);

  const handleFeatureClick = useCallback((index: number) => {
    handleFeatureChange(index);
  }, [handleFeatureChange]);

  const handlePrevious = useCallback(() => {
    const newIndex = activeFeature > 0 ? activeFeature - 1 : featuresData.length - 1;
    handleFeatureChange(newIndex);
  }, [activeFeature, handleFeatureChange]);

  const handleNext = useCallback(() => {
    const newIndex = activeFeature < featuresData.length - 1 ? activeFeature + 1 : 0;
    handleFeatureChange(newIndex);
  }, [activeFeature, handleFeatureChange]);

  const currentFeature = featuresData[activeFeature];

  return (
    <section 
      ref={containerRef}
      className={`min-h-screen py-16 transition-all duration-500 ${
        isSticky ? 'sticky top-0' : ''
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* iPhone Mockup - Left Side */}
          <div className="flex items-center justify-center">
            <IPhoneMockup
              feature={currentFeature}
              onPrevious={handlePrevious}
              onNext={handleNext}
              isAnimating={isAnimating}
            />
          </div>
          
          {/* Feature Navigation - Right Side */}
          <div className="flex items-center">
            <FeatureNavigation
              features={featuresData}
              activeFeature={activeFeature}
              onFeatureClick={handleFeatureClick}
            />
          </div>
        </div>
      </div>
    </section>
  );
};