import React from 'react';
import { 
  DiPython, DiReact, DiJavascript1, DiNodejsSmall, DiMongodb, DiGithubBadge 
} from 'react-icons/di';
import { SiDjango, SiPostgresql, SiRazorpay } from 'react-icons/si';

const ICONS_INNER = [
  { icon: <DiPython className="text-[#4B8BBE]" />, label: 'Python', style: { top: '0%', left: '50%', transform: 'translate(-50%, -50%)' } },
  { icon: <SiDjango className="text-[#44B78B]" />, label: 'Django', style: { top: '50%', left: '100%', transform: 'translate(-50%, -50%)' } },
  { icon: <DiReact className="text-[#61DAFB]" />, label: 'React', style: { top: '100%', left: '50%', transform: 'translate(-50%, -50%)' } },
  { icon: <DiJavascript1 className="text-[#F7DF1E]" />, label: 'JavaScript', style: { top: '50%', left: '0%', transform: 'translate(-50%, -50%)' } }
];

const ICONS_OUTER = [
  { icon: <DiNodejsSmall className="text-[#81C784]" />, label: 'Node.js', style: { top: '0%', left: '50%', transform: 'translate(-50%, -50%)' } },
  { icon: <SiPostgresql className="text-[#64B5F6]" />, label: 'SQL', style: { top: '25%', left: '93%', transform: 'translate(-50%, -50%)' } },
  { icon: <DiMongodb className="text-[#81C784]" />, label: 'MongoDB', style: { top: '75%', left: '93%', transform: 'translate(-50%, -50%)' } },
  { icon: <DiGithubBadge className="text-[#FFFFFF]" />, label: 'GitHub', style: { top: '100%', left: '50%', transform: 'translate(-50%, -50%)' } },
  { icon: <SiRazorpay className="text-[#33B5E5]" />, label: 'Razorpay', style: { top: '50%', left: '0%', transform: 'translate(-50%, -50%)' } }
];

export default function TechOrbit() {
  return (
    <div className="orbit-container select-none scale-[0.8] sm:scale-100">
      {/* Central Glow Core */}
      <div className="absolute w-24 h-24 rounded-full bg-gradient-to-tr from-[#7C3AED]/90 via-[#4F46E5]/90 to-[#EC4899]/90 flex items-center justify-center shadow-[0_0_35px_rgba(124,58,237,0.5),_inset_0_0_15px_rgba(255,255,255,0.2)] border border-white/30 z-10 group cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        <svg className="w-11 h-11 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M18 28L36 78L50 48L64 78L82 28" 
            stroke="currentColor" 
            strokeWidth="10" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <path 
            d="M28 40L38 68L50 50L62 68L72 40" 
            stroke="#00F5FF" 
            strokeWidth="5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <circle cx="50" cy="48" r="6" fill="#EC4899" className="animate-ping" style={{ animationDuration: '3s' }} />
          <circle cx="50" cy="48" r="5" fill="#EC4899" />
        </svg>
      </div>

      {/* Orbit Circle 1 */}
      <div className="orbit-circle orbit-circle-1">
        {ICONS_INNER.map((item, index) => (
          <div 
            key={index} 
            className="orbit-icon-node" 
            style={item.style}
            title={item.label}
          >
            {item.icon}
          </div>
        ))}
      </div>

      {/* Orbit Circle 2 */}
      <div className="orbit-circle orbit-circle-2">
        {ICONS_OUTER.map((item, index) => (
          <div 
            key={index} 
            className="orbit-icon-node" 
            style={item.style}
            title={item.label}
          >
            {item.icon}
          </div>
        ))}
      </div>

      {/* Orbit Circle 3 (Visual only) */}
      <div className="orbit-circle orbit-circle-3"></div>
    </div>
  );
}
