import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Journey', href: '#journey' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
  
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        scrolled 
          ? 'py-4 bg-[#020617]/80 backdrop-blur-md border-b border-[#00F5FF]/10 shadow-[0_4px_30px_rgba(0,245,255,0.03)]' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#" 
          className="flex items-center gap-2.5 font-heading text-xl font-bold tracking-tight text-white group" 
          onClick={(e) => handleLinkClick(e, '#')}
        >
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-[#7C3AED]/20 via-[#4F46E5]/20 to-[#EC4899]/20 border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.15)] group-hover:border-[#00F5FF]/30 group-hover:shadow-[0_0_20px_rgba(0,245,255,0.25)] transition-all duration-300">
            <svg className="w-5 h-5 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M18 28L36 78L50 48L64 78L82 28" 
                stroke="currentColor" 
                strokeWidth="12" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
              <path 
                d="M28 40L38 68L50 50L62 68L72 40" 
                stroke="#00F5FF" 
                strokeWidth="6" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
              <circle cx="50" cy="48" r="6" fill="#EC4899" />
            </svg>
          </div>
          <div className="flex items-center">
            <span className="text-[#00F5FF]">&lt;</span>
            <span className="group-hover:text-white transition-colors duration-200">Weslee</span>
            <span className="text-[#EC4899]">/&gt;</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#CBD5E1] hover:text-[#00F5FF] hover:translate-y-[-1px] transition-all duration-200"
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#EC4899] text-white shadow-[0_4px_15px_rgba(124,58,237,0.3)] hover:scale-105 transition-all duration-200"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            Connect
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#020617] border-b border-white/5 px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-semibold text-[#CBD5E1] hover:text-[#00F5FF]"
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="text-center font-bold px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-lg"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            Connect
          </a>
        </div>
      )}
    </nav>
  );
}
