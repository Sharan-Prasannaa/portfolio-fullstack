// frontend/src/pages/Home.jsx
import React from "react";
import "../styles/Home.css";
import { Mail, Github, Linkedin, Phone } from "lucide-react";

const Home = () => {
  return (
    <section id="home_section" className="hero">
      <div className="hero-bg-gradient" />

      <div className="hero-content">
        <div className="hero-left">
          <span className="status">
            <span className="dot" /> Open to work
          </span>

          <p className="role">FULL STACK DEVELOPER</p>

          <h1>
            {/* Sharan <br /> Kumar */}
          </h1>
        </div>

        <div className="hero-right">
          <video
            src="/videos/hero-video.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </section>

  );
};

export default Home;
