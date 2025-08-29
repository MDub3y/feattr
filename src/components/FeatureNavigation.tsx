import { Feature } from "@/data/featuresData";

interface FeatureNavigationProps {
  features: Feature[];
  activeFeature: number;
  onFeatureClick: (index: number) => void;
}

export const FeatureNavigation = ({ features, activeFeature, onFeatureClick }: FeatureNavigationProps) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mx-12 space-y-2">
        <h3 className="text-2xl font-bold text-text-dark">Feature Showcase</h3>
      </div>
      
      {/* Feature List */}
      <div className="mx-20 space-y-6">
        {features.map((feature, index) => (
          <div key={feature.id} className="relative">
            {/* Active Indicator */}
            {index === activeFeature && (
              <div className="absolute -left-6 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-primary transition-all duration-300 ease-out" />
            )}
            
            {/* Feature Item */}
            <button
              onClick={() => onFeatureClick(index)}
              className={`group w-full text-left transition-all duration-300 hover:scale-[1.02] ${
                index === activeFeature 
                  ? 'text-text-dark' 
                  : 'text-text-muted hover:text-text-dark'
              }`}
            >
              <div className="space-y-1">
                <p className={`text-lg font-medium transition-colors duration-300 ${
                  index === activeFeature 
                    ? 'text-text-dark' 
                    : 'text-text-muted group-hover:text-text-dark'
                }`}>
                  Feature {feature.id}: Lorem ipsum dolor
                </p>
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};