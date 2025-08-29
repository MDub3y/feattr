import { useState, useCallback } from "react";
import { IPhoneMockup } from "./IPhoneMockup";
import { FeatureNavigation } from "./FeatureNavigation";
import { featuresData } from "@/data/featuresData";
import { useScrollNavigation } from "@/hooks/useScrollNavigation";

export const FeatureShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // --- tune these to your layout ---
  const HEADER_OFFSET_PX = 110; // match your sticky <header> height
  const STEP_VH = 100;         // scroll distance per feature (1 screen per step)
  const totalScrollVh = Math.max(1, featuresData.length) * STEP_VH;

  const handleFeatureChange = useCallback(
    (newIndex: number) => {
      if (newIndex === activeFeature) return;
      setIsAnimating(true);
      setTimeout(() => {
        setActiveFeature(newIndex);
        setTimeout(() => setIsAnimating(false), 50);
      }, 150);
    },
    [activeFeature]
  );

  const { containerRef } = useScrollNavigation({
    totalFeatures: featuresData.length,
    activeFeature,
    setActiveFeature: handleFeatureChange,
  });

  const handleFeatureClick = useCallback(
    (index: number) => handleFeatureChange(index),
    [handleFeatureChange]
  );

  const handlePrevious = useCallback(() => {
    const newIndex =
      activeFeature > 0 ? activeFeature - 1 : featuresData.length - 1;
    handleFeatureChange(newIndex);
  }, [activeFeature, handleFeatureChange]);

  const handleNext = useCallback(() => {
    const newIndex =
      activeFeature < featuresData.length - 1 ? activeFeature + 1 : 0;
    handleFeatureChange(newIndex);
  }, [activeFeature, handleFeatureChange]);

  const currentFeature = featuresData[activeFeature];

  return (
    <section ref={containerRef} className="relative">
      {/* Pinned overlay (does not move) */}
      <div
        className="sticky z-10"
        style={{
          top: HEADER_OFFSET_PX,
          height: `calc(100vh - ${HEADER_OFFSET_PX}px)`,
        }}
      >
        <div className="container mx-auto h-full px-6">
          <div className="grid h-full grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            {/* iPhone (fixed-in-place) */}
            <div className="flex h-full items-center justify-center">
              <IPhoneMockup
                feature={currentFeature}
                onPrevious={handlePrevious}
                onNext={handleNext}
                isAnimating={isAnimating}
              />
            </div>

            {/* Feature list (also fixed-in-place) */}
            <div className="flex h-full items-center">
              <FeatureNavigation
                features={featuresData}
                activeFeature={activeFeature}
                onFeatureClick={handleFeatureClick}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Invisible scroll driver (the section's height) */}
      <div aria-hidden style={{ height: `${totalScrollVh}vh` }} />
    </section>
  );
};
