
import React from "react";
import background from "../assets/background.mp4"; 

function Hero() {
  return (
    <section className="hero-section">
      <video
        className="hero-video"
        src={background}
        autoPlay
        loop
        muted
      />
      <div className="hero-text">
        <h1>Welcome to UGCC!</h1>
        <p>Join our Cybersecurity Club and explore the world of tech!</p>
      </div>
    </section>
  );
}

export default Hero;
