import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FacultyProfile from "@/components/FacultyProfile";
import PublicationsSection from "@/components/PublicationsSection";
import PatentsSection from "@/components/PatentsSection";
import CommercializationSection from "@/components/CommercializationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FacultyProfile />
      <PublicationsSection />
      <PatentsSection />
      <CommercializationSection />
      <Footer />
    </div>
  );
};

export default Index;
