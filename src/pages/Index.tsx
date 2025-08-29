import { FeatureShowcase } from "@/components/FeatureShowcase";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      {/* <section className="flex min-h-[200px] items-center justify-center bg-surface-light">
        <div className="text-center">
          <h1 className="mb-6 text-5xl font-bold text-text-dark lg:text-6xl">
            Feature Showcase
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-text-muted">
            Experience our interactive feature demonstration with smooth animations and responsive design
          </p>
        </div>
      </section> */}
      {/* Heading should always stay on screen */}
      <header className="sticky top-0 z-50 bg-background border-b border-surface-light shadow-elegant">
        <div className="container mx-auto px-6 py-4 text-center">
          <h1 className="text-2xl font-bold text-text-dark lg:text-2xl">
            Feature Showcase
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-text-muted lg:text-md">
            Experience our interactive feature demonstration with smooth animations and responsive design
          </p>
        </div>
      </header>

      {/* Feature Showcase */}
      <FeatureShowcase />
      
      {/* Additional Content Section */}
      {/* <section className="min-h-screen bg-surface-light">
        <div className="container mx-auto flex items-center justify-center px-6 py-16">
          <div className="text-center">
            <h2 className="mb-6 text-4xl font-bold text-text-dark">
              Continue Scrolling
            </h2>
            <p className="text-lg text-text-muted">
              This section demonstrates that the showcase doesn't interfere with normal page scrolling
            </p>
          </div>
        </div>
      </section> */}
    </main>
  );
};

export default Index;
