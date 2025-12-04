import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { DepartmentsSection } from "./components/DepartmentsSection";
import { NewsSection } from "./components/NewsSection";
import { PrincipalMessage } from "./components/PrincipalMessage";
import { Footer } from "./components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <StatsSection />
      <DepartmentsSection />
      <NewsSection />
      <PrincipalMessage />
      <Footer />
    </div>
  );
};

export default Index;