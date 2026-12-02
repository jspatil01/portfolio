import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-paper-bg text-paper-ink dark:bg-carbon-bg dark:text-carbon-ink transition-colors duration-300 font-sans selection:bg-copper-500 selection:text-white relative">
      {/* Subtle Warm Editorial Blueprint Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-50 dark:opacity-25 grid-pattern"></div>
      
      {/* Warm Copper & Amber Ambient Light Orb */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[760px] h-[360px] bg-gradient-to-tr from-copper-500/20 via-amber-500/12 to-transparent blur-[130px] pointer-events-none z-0 animate-float-slow"></div>

      {/* Navigation */}
      <Navbar />

      {/* Main Content Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32 py-12 md:py-20">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
