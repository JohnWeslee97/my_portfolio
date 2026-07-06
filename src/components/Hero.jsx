import React, { useEffect, useState } from 'react';
import TechOrbit from './TechOrbit';

const ROLES = [
  'Full Stack Developer',
  'Django Developer',
  'Backend Engineer',
  'Schema Designer',
  'Problem Solver',
  'Ai Explorer',
  'Package Author'
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const activeWord = ROLES[roleIdx];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(activeWord.substring(0, displayText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayText(activeWord.substring(0, displayText.length + 1));
      }, 100);
    }

    if (!isDeleting && displayText === activeWord) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIdx]);

  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden relative">
      {/* Background visual graphics */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(79,70,229,0.12)_0%,transparent_60%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left text column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
         

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight font-heading leading-[1.05] text-white">
             JOHN <span className="text-gradient-primary">WESLEE</span>
          </h1>

          <div className="h-10 mt-4 flex items-center">
            <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-[#00F5FF] font-mono typing-cursor">
              {displayText}
            </h2>
          </div>

          <p className="text-[#CBD5E1] text-base sm:text-lg max-w-lg mt-6 mb-10 leading-relaxed font-normal">
            Building scalable digital experiences with Django, React, AI, and modern web technologies.
          </p>

          <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start">
            <a 
              href="#projects" 
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899] text-white text-sm font-bold tracking-wide shadow-[0_4px_25px_rgba(124,58,237,0.4)] hover:shadow-[0_8px_30px_rgba(236,72,153,0.5)] transition-all hover:scale-105 active:scale-95 duration-200"
            >
              Explore My Work
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert('Resume download initiated!'); }}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#00F5FF]/30 hover:bg-white/10 text-white text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95 duration-200"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right graphical/orbit column */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <TechOrbit />
        </div>
      </div>
    </section>
  );
}
