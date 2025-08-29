import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Feature } from "@/data/featuresData";

interface IPhoneMockupProps {
  feature: Feature;
  onPrevious: () => void;
  onNext: () => void;
  isAnimating: boolean;
}

export const IPhoneMockup = ({ feature, onPrevious, onNext, isAnimating }: IPhoneMockupProps) => {
  return (
    <div className="relative flex justify-center mx-auto w-full max-w-sm lg:max-w-md">
      {/* iPhone Frame */}
      <div className="relative h-[600px] w-[310px] aspect-[9/19.5] rounded-[3rem] bg-black p-3 shadow-[0_0_12px_rgba(255,255,255,0.08),0_0_20px_rgba(0,0,0,0.6)]
      before:absolute before:inset-0 before:rounded-[3rem] 
      before:border before:border-white/10 before:pointer-events-none">
        {/* Screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-black">
          {/* Dynamic Gradient Background */}
          <div className={`absolute inset-0 transition-all duration-700 ease-in-out ${feature.gradient}`} />
          
          {/* Notch */}
          <div className="absolute left-1/2 top-0 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-black" />
          
          {/* Content Container */}
          <div className="relative z-10 flex h-full flex-col justify-between p-8 pt-16 text-white">
            {/* Feature Content */}
            <div className={`space-y-6 transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              {/* Feature Title */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-blue-200">{feature.title} -</p>
                <h2 className="text-xl font-bold leading-tight tracking-wide">{feature.heading}</h2>
              </div>
              
              {/* Bullet Points */}
              <div className="space-y-4">
                {feature.bullets.map((bullet, index) => (
                  <div 
                    key={index}
                    className="flex items-start space-x-3 text-sm leading-relaxed"
                    style={{
                      animationDelay: isAnimating ? '0ms' : `${index * 100}ms`
                    }}
                  >
                    <div className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white/80" />
                    <p className="text-white/90">{bullet}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation Arrows */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={onPrevious}
                className="h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={onNext}
                className="h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};