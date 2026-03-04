import React from "react";
import { Box } from "@mui/material";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import hero from "../assets/hero.png";
import HeroSection from "../Components/HeroSection";
import FeatureBoxes from "../Components/FeatureBoxes";
import EngagementSection from "../Components/EngagementSection";
import FeaturesSection from "../Components/FeaturesSection";
import FeatureBlock from "../Components/FeatureBlocks";
import ProcessSection from "../Components/processSetion";
import AutoSection from "../Components/AutomationSection";  
import UsersSection from "../Components/UsersSection";

 





function Landing() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: "url(')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Navbar />
      <Hero />
      <HeroSection />
      <FeatureBoxes />
      <EngagementSection />
      <FeaturesSection />
      <FeatureBlock/>
      <ProcessSection/>
      <AutoSection/>
      <UsersSection/>
    
    
      
    </Box>
    );
  
};

export default Landing;
