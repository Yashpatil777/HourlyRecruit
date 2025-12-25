import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import NavbarSection from "./components/NavbarSection/NavbarSection.jsx";
import HeroSection from "./Components/HeroSection/HeroSection.jsx";
import HowItWorks from "./components/HowItWorks/HowItWorks.jsx";
import WhyHourlyRecruit from "./components/WhyHourlyRecruit/WhyHourlyRecruit.jsx";
import WhoWeServe from "./components/WhoWeServe/WhoWeServe.jsx";
import FooterCTA from "./components/FooterCTA/FooterCTA.jsx";
import "./styles/styles.css"


function App() {
  return (
    <div>
      <NavbarSection />
      <HeroSection />
      <HowItWorks />
      <WhyHourlyRecruit />
      <WhoWeServe />
      <FooterCTA />
    </div>
  );
}

export default App;