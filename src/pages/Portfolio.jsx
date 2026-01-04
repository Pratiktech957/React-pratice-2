import Navbar from "../components/Navbar";
import Hero3D from "../components/Hero3D"; // 3D Background

import About from "../components/About";

import Skills from "../components/Skills";
import SkillsPC from "../components/SkillsPC";

import Experience from "../components/Experience";

import Services from "../components/Services";

import Projects from "../components/Projects";
import Project3D from "../components/Project3D";

import Robot from "../components/Robot";

import Contact from "../components/Contact";


const Portfolio = () => {
  return (
    <>
      <Navbar />

      {/* 🔥 3D Hero Background + Hero Text */}
      <div className="relative">
        <Hero3D />
      </div>

      <About />

      {/* 🔥 Skills + 3D PC Setup */}
      <Skills />
      <SkillsPC />

      <Experience />

      {/* 🔥 Animated AI Robot */}
      <Robot />

      <Services />

      {/* 🔥 Projects + 3D Showcase */}
      <Projects />
      <Project3D />

      <Contact />
    </>
  );
};

export default Portfolio;
