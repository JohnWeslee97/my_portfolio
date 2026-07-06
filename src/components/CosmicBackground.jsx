import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Generate static config for stars to avoid re-renders
const STARS = Array.from({ length: 60 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  duration: Math.random() * 4 + 2
}));

export default function CosmicBackground() {
  const [comets, setComets] = useState([]);

  // Generate comets periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const angle = 15 + Math.random() * 15; // 15 to 30 degrees down-right
      const startY = Math.random() * 30 - 5; // -5% to 25% height
      const travelY = 25 + Math.random() * 15; // travel 25% to 40% height downwards
      const duration = Math.random() * 0.3 + 0.7; // 0.7s to 1.0s (rapid, realistic meteor speed)
      
      const newComet = {
        id: Date.now(),
        startX: '-15%',
        startY: `${startY}%`,
        endX: '115%',
        endY: `${startY + travelY}%`,
        angle,
        duration,
        size: Math.floor(Math.random() * 40) + 80 // 80px to 120px streak length
      };
      setComets((prev) => [...prev, newComet]);
      
      // Clean up comet after animation finishes
      setTimeout(() => {
        setComets((prev) => prev.filter((c) => c.id !== newComet.id));
      }, duration * 1000 + 200);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#020617]">
      {/* Deep Space Background Mesh */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#0b0f19] to-[#020617] opacity-90"></div>
      
      {/* Aurora nebulas */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#4F46E5] opacity-[0.08] filter blur-[120px]"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#EC4899] opacity-[0.05] filter blur-[120px]"></div>
      <div className="absolute top-[60%] left-[40%] w-[400px] h-[400px] rounded-full bg-[#06B6D4] opacity-[0.05] filter blur-[100px]"></div>

      {/* Twinkling Starfield */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white opacity-80"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: '0 0 4px #ffffff'
          }}
          animate={{
            opacity: [0.2, 1, 0.2]
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Floating Crescent/Glowing Moon */}
      <motion.div
        className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-[#cbd5e1] via-[#ffffff] to-[#94a3b8] opacity-[0.25] shadow-[0_0_40px_rgba(255,255,255,0.15)]"
        style={{ top: '12%', right: '15%' }}
        animate={{
          y: [0, -15, 0],
          rotate: [0, 8, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Subtle crescent shadow overlay */}
        <div className="absolute inset-0.5 rounded-full bg-[#020617] translate-x-3 -translate-y-1 opacity-90"></div>
      </motion.div>

      {/* Floating Saturn with 3D Rings */}
      <motion.div
        className="absolute w-36 h-36 flex items-center justify-center"
        style={{ top: '65%', left: '8%' }}
        animate={{
          y: [0, 15, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          {/* Back Ring (Behind Planet) */}
          <div 
            className="absolute w-[130px] h-[26px] rounded-full border-[5px] border-amber-200/25"
            style={{
              transform: 'rotate(-15deg)',
              clipPath: 'inset(0 0 50% 0)',
              zIndex: 1,
              boxShadow: '0 0 8px rgba(209, 205, 197, 0.15), inset 0 0 6px rgba(245, 224, 183, 0.1)',
              outline: '1px solid rgba(233, 231, 225, 0.1)',
              outlineOffset: '3px'
            }}
          />

          {/* Planet Body */}
          <div 
            className="absolute w-14 h-14 rounded-full shadow-[inset_-5px_-5px_12px_rgba(0,0,0,0.85),0_0_15px_rgba(245,224,183,0.18)]"
            style={{
              background: 'linear-gradient(to bottom, #d1c5bdff 0%, #cfc8c1ff 15%, #d3c6b8ff 30%, #dec29b 45%, #dbd2caff 60%, #e7e4e1ff 75%, #eceae7ff 100%)',
              zIndex: 2
            }}
          >
            {/* Shading overlay for 3D sphere look */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-white/15 rounded-full pointer-events-none"></div>
          </div>

          {/* Front Ring (In Front of Planet) */}
          <div 
            className="absolute w-[130px] h-[26px] rounded-full border-[5px] border-amber-200/25"
            style={{
              transform: 'rotate(-15deg)',
              clipPath: 'inset(50% 0 0 0)',
              zIndex: 3,
              boxShadow: '0 0 8px rgba(245, 224, 183, 0.15), inset 0 0 6px rgba(245, 224, 183, 0.1)',
              outline: '1px solid rgba(245, 224, 183, 0.1)',
              outlineOffset: '3px'
            }}
          />
        </div>
      </motion.div>

      {/* Shooting Comets */}
      {comets.map((comet) => (
        <motion.div
          key={comet.id}
          className="absolute bg-gradient-to-r from-transparent via-[#00F5FF]/80 to-white"
          style={{
            width: `${comet.size}px`,
            height: '2px',
            transform: `rotate(${comet.angle}deg)`,
            transformOrigin: 'right center'
          }}
          initial={{
            left: comet.startX,
            top: comet.startY,
            opacity: 0,
            scaleX: 0.2
          }}
          animate={{
            left: [comet.startX, comet.endX],
            top: [comet.startY, comet.endY],
            opacity: [0, 1, 1, 0],
            scaleX: [0.3, 1, 1, 0.2]
          }}
          transition={{
            duration: comet.duration,
            ease: "linear"
          }}
        >
          {/* Bright glowing meteor head (nucleus) */}
          <div 
            className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white"
            style={{
              boxShadow: '0 0 10px #ffffff, 0 0 18px #00F5FF, 0 0 25px #00F5FF'
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
