import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Internships from "./components/Internships";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Internships/>
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
