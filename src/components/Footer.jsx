import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 bg-slate-950/60 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-1.5 font-heading text-lg font-bold text-white" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
          <span className="text-[#00F5FF]">&lt;</span>
          <span>Weslee</span>
          <span className="text-[#EC4899]">/&gt;</span>
        </a>

        <p className="text-[10px] text-slate-500 font-medium">
          &copy; {new Date().getFullYear()} V. John Weslee. All rights reserved. Built with React & Tailwind CSS.
        </p>

        <button 
          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-[#00F5FF]/30 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
          onClick={scrollToTop}
          aria-label="Scroll to Top"
        >
          ▲
        </button>
      </div>
    </footer>
  );
}
