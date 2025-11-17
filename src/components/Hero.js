import React from "react";
import "./Hero.css";

// Import images
import profilePic from "../images/shortshirt.png";
import bgImage from "../images/background.png";

// Import icons
import { FaLinkedin, FaGithub, FaEnvelope, FaInstagram } from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background Image */}
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Hero Content */}
      <div className="hero-content">
        {/* Profile Picture */}
        <img src={profilePic} alt="Profile" className="profile-pic" />

        {/* Info Box */}
        <div className="info-box">
          <h1>Hi, I'm <span>Nithya Kalyani</span> 👋</h1>
          <p>
            
            Full-Stack Developer | UI/UX Intern | Backend Intern <br />
            Passionate about coding, problem-solving, and building web applications.
            
          </p>

          {/* Social Icons */}
          <div className="social-icons">
            <a href="https://www.linkedin.com/in/e-nithya-kalyani-a5a533269/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://github.com/ENithya23" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://leetcode.com/u/enithya_23/" target="_blank" rel="noopener noreferrer">
              <SiLeetcode />
            </a>
            <a href="https://auth.geeksforgeeks.org/user/YOUR-LINK" target="_blank" rel="noopener noreferrer">
              <SiGeeksforgeeks />
            </a>
            <a href="mailto:nithyakalyani2306@gmail.com">
              <FaEnvelope />
            </a>
            <a href="https://www.instagram.com/YOUR-LINK" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
