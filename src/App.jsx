import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CommandPalette from './components/CommandPalette';
import AIAssistant from './components/AIAssistant';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CareerMap from './components/CareerMap';
import Projects from './components/Projects';
import SkillsGalaxy from './components/SkillsGalaxy';
import Achievements from './components/Achievements';
import CertificatesGrid from './components/CertificatesGrid';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CosmicBackground from './components/CosmicBackground';

export const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  // Handle cursor glow tracking
  useEffect(() => {
    const updateMousePos = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePos);
    return () => window.removeEventListener('mousemove', updateMousePos);
  }, []);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen text-white">
          {/* Cosmic Space Background */}
          <CosmicBackground />

          <div className="relative z-10">
            <div 
              className="cursor-light-glow" 
              style={{ 
                left: `${mousePos.x}px`, 
                top: `${mousePos.y}px` 
              }}
            ></div>

            {/* Floating UI utilities */}
            <CommandPalette isOpen={isPaletteOpen} setIsOpen={setIsPaletteOpen} />
            <AIAssistant />

            {/* Core Structure */}
            <Navbar />
            <main>
              <Hero />
              <About />
              <CareerMap />
              <Projects />
              <SkillsGalaxy />
              <Achievements />
              <CertificatesGrid />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      )}
    </>
  );
};

export default App;
