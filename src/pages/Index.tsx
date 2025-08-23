import HeroSection from "@/components/HeroSection";
import PublicationsSection from "@/components/PublicationsSection";
import PatentsSection from "@/components/PatentsSection";
import CommercializationSection from "@/components/CommercializationSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <div id="hero">
        <HeroSection />
      </div>
      <div id="publications">
        <PublicationsSection />
      </div>
      <div id="patents">
        <PatentsSection />
      </div>
      <div id="commercialization">
        <CommercializationSection />
      </div>
    </div>
  );
};

export default Index;
