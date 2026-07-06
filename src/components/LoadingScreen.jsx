import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setFadeOut(true), 400);
          setTimeout(onComplete, 800);
          return 100;
        }
        // Random incremental speed
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#020617] transition-opacity duration-700 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {/* Visual background details */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1)_0%,transparent_60%)]"></div>
      
      <div className="relative flex flex-col items-center gap-8 max-w-lg w-full px-6">
        {/* Animated geometric rings */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00F5FF]/30 animate-[spin_12s_linear_infinite]"></div>
          <div className="absolute inset-2 rounded-full border border-double border-[#7C3AED]/40 animate-[spin_8s_linear_infinite_reverse]"></div>
          <div className="absolute inset-4 rounded-full border border-dotted border-[#EC4899]/50 animate-[spin_4s_linear_infinite]"></div>
          <div className="text-[#00F5FF] font-mono text-lg font-bold">{progress}%</div>
        </div>

        {/* Text reveal animation */}
        <div className="text-center">
          <h1 
            className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.2em] font-heading select-none text-gradient-primary uppercase whitespace-nowrap"
            style={{
              clipPath: `inset(0 ${100 - progress}% 0 0)`,
              transition: 'clip-path 0.1s ease-out'
            }}
          >
             John Weslee
          </h1>
          <p className="text-xs tracking-[0.5em] text-[#CBD5E1]/60 font-mono mt-3 uppercase">
            Full stack developer
          </p>
        </div>

        {/* Loading progress bar */}
        <div className="w-48 h-[2px] bg-slate-900 rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899] rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
