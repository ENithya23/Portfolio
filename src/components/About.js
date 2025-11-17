import React from "react";
import "./About.css";
import hobby from "../images/hobby.png";
import hobby2 from "../images/hobby2.png";
import ncc from "../images/nccgroup.png";
import steak from "../images/steak.png";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Left Side - Text */}
        <div className="about-text">
          <h2>About Me 🌸</h2>

          <p>
            Hey there! I’m <strong>Nithya Kalyani</strong> the girl who codes,
            commands, and occasionally cries over bugs 😅.
          </p>

          <p>
            I’m a <strong>Full-Stack Developer</strong> who loves bringing ideas
            to life through beautiful designs and smart logic. I’ve explored both{" "}
            <strong>Frontend</strong> and <strong>backend development</strong>,
            and I’m always up for learning something new (preferably with snacks 🍪).
          </p>

          <p>
            With a <strong>300+ day streak</strong> on GeeksforGeeks, I’ve probably
            solved more coding problems than real-life ones--but hey, that’s progress!
          </p>

          <p>
            When I’m not coding, I’m an <strong>NCC cadet</strong> — where mornings
            start before the sun, parades test my patience, and punishments build
            character (and leg muscles 🫡). From making 3 TN girls stand in perfect
            formation to keeping people quiet during events 😆 — I’ve done it all!
          </p>

          <p>
            Outside of that, I’m a total softie for <strong>pets 🐶</strong>, a
            shopaholic 🛍️ who believes “adding to cart” is therapy, and someone who
            loves editing videos and exploring cool tech that keeps me up past midnight 🌙.
          </p>

          <p>
            <strong>Hobbies:</strong> Coding (when my brain cooperates), exploring
            gadgets, late-night video editing, playing with pets, and shopping
            like there’s no tomorrow 💃.
          </p>

          <p>
            In short — I build, I break, I fix, I march, I shop, and I love every
            part of this chaotic, fun, tech-filled journey 💖.
          </p>
        </div>

        {/* Right Side - Small Photo Container */}
        <div className="about-photo-container">
          <img src={ncc} alt="NCC Group" />
          <img src={steak} alt="Fun Moment" />
          <img src={hobby} alt="Hobby" />
        </div>
      </div>
    </section>
  );
}

export default About;
