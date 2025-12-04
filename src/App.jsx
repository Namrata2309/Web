import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { DepartmentsSection } from "./components/DepartmentsSection";
import { NewsSection } from "./components/NewsSection";
import { PrincipalMessage } from "./components/PrincipalMessage";
import { Footer } from "./components/Footer";
import Computer from "./pages/Computer";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#CEE2FA]">
        {/* Header is always visible */}
        <Header />

        {/* Routes */}
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <StatsSection />
                <DepartmentsSection />
                <NewsSection />
                <PrincipalMessage />
              </>
            }
          />

          {/* Computer Department Page */}
          <Route path="/Computer" element={<Computer />} />
        </Routes>

        {/* Footer is always visible */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
