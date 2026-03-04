import React from "react";
import { Box, Typography, Button } from "@mui/material";
import "./Hero.css";


function Hero() {
  return (
    <Box className="hero-container">

      
      <Box className="hero-bg" />

      
      <Box className="hero-overlay" />

      
      
      <Box className="hero-content">
        <Typography className="hero-title">
        Automate Your DMs .
          <br />
          <span className="highlight">Multiply Your Results.</span>
        </Typography>

        <Typography className="hero-subtitle">
          Reply instantly. Send links automatically. Boost engagement effortlessly.
        </Typography>

        <Button className="hero-btn" variant="contained">
          Start For Free
        </Button>
      </Box>

      
      <Box className="floating-card card-one">
        💬 “Send me the trial link”
      </Box>

      <Box className="floating-card card-two">
        🚀 Link sent in DM!
      </Box>

      <Box className="floating-card card-three">
        🔥 60K+ Messages Delivered
      </Box>

    </Box>
  );
}

export default Hero;