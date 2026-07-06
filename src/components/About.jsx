import React from 'react';

const CARDS = [
  { 
    title: 'Problem Solver', 
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE600" />
            <stop offset="100%" stopColor="#FF3D00" />
          </linearGradient>
        </defs>
        <path d="M13 2L3 14H12V22L21 10H12L13 2Z" fill="url(#boltGrad)" stroke="url(#boltGrad)" strokeWidth="1" strokeLinejoin="round"/>
      </svg>
    ), 
    desc: 'Analyzing bottlenecks, refactoring database architecture, and optimization algorithms.' 
  },
  { 
    title: 'Django Specialist', 
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pythonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E676" />
            <stop offset="100%" stopColor="#00B0FF" />
          </linearGradient>
        </defs>
        <path d="M11.96 2c-3.31 0-6.1 2.79-6.1 6.1v1.61h6.42v.8H5.86c-2.11 0-3.81 1.71-3.81 3.82v2.41c0 2.11 1.7 3.82 3.81 3.82h2.41v-3.21c0-2.11 1.71-3.82 3.82-3.82h6.42V8.1c0-3.31-3.24-6.1-6.55-6.1zm-2.41 3.86a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="url(#pythonGrad)"/>
        <path d="M12.04 22c3.31 0 6.1-2.79 6.1-6.1v-1.61h-6.42v-.8h6.42c2.11 0 3.81-1.71 3.81-3.82V7.26c0-2.11-1.7-3.82-3.81-3.82h-2.41v3.21c0 2.11-1.71 3.82-3.82 3.82H5.49v5.43c0 3.31 3.24 6.1 6.55 6.1zm2.41-3.86a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="url(#pythonGrad)"/>
      </svg>
    ), 
    desc: 'Crafting modular API systems, relational schemas, ORMs, and secure authentication flow.' 
  },
  { 
    title: 'Backend Developer', 
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gearGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" fill="url(#gearGrad)" />
      </svg>
    ), 
    desc: 'Deploying servers, containerized pipelines, task scheduling, and secure gateways.' 
  },
  { 
    title: 'AI Enthusiast', 
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F5FF" />
            <stop offset="100%" stopColor="#9D4EDD" />
          </linearGradient>
        </defs>
        <path d="M12 2V5M8 4H16M5 11V9A3 3 0 0 1 8 6H16A3 3 0 0 1 19 9V11" stroke="url(#aiGrad)" strokeWidth="2" strokeLinecap="round" />
        <rect x="4" y="11" width="16" height="10" rx="3" fill="url(#aiGrad)" />
        <circle cx="9" cy="16" r="1.5" fill="#090d16" />
        <circle cx="15" cy="16" r="1.5" fill="#090d16" />
        <path d="M11 19H13" stroke="#090d16" strokeWidth="2" strokeLinecap="round" />
        <path d="M2 15H4M20 15H22" stroke="url(#aiGrad)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ), 
    desc: 'Integrating machine learning modules, semantic vector search, and analytical pipelines.' 
  }
];


const STATS = [
  { value: '5+', label: 'Projects Built' },
  { value: '3 M', label: 'Industry Experience' },
  { value: '4+', label: 'Certifications' },
  { value: 'Multi', label: 'Hackathons Joined' }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-xs uppercase tracking-[0.2em] text-[#00F5FF] font-bold">About John</span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white mt-3 mb-6">
            Designing High-Performance Systems
          </h2>
          <p className="text-[#CBD5E1] text-base md:text-lg leading-relaxed font-normal">
            I'm a Computer Science graduate passionate about building real-world web applications and solving meaningful problems through technology. I focus on backend modularity, performant APIs, and clean design implementation.
          </p>
        </div>

        {/* 3D-Tilt Style Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {CARDS.map((card, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-6 rounded-2xl glow-border hover:-translate-y-2 hover:scale-[1.02] hover:border-[#00F5FF]/30 transition-all duration-300 flex flex-col items-center text-center cursor-default group"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Animated Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-6 rounded-2xl text-center glow-border flex flex-col justify-center items-center"
            >
              <div className="text-3xl md:text-4xl font-extrabold text-gradient-primary tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-[#CBD5E1] font-semibold tracking-wider mt-2.5 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
