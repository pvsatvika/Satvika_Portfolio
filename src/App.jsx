import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProjects from './components/FeaturedProjects';
import MoreProjects from './components/MoreProjects';
import Skills from './components/Skills';
import Mentorship from './components/Mentorship';
import Hackathons from './components/Hackathons';
import Certifications from './components/Certifications';
import Community from './components/Community';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="editorial-portfolio-app">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <FeaturedProjects />
          <MoreProjects />
          <Skills />
          <Mentorship />
          <Hackathons />
          <Certifications />
          <Community />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
