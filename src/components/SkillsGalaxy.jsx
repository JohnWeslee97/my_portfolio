import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const SKILLS_DATA = [
  {
    category: 'Frontend',
    icon: '🎨',
    layer: 'UI LAYER',
    subtitle: 'Client-side interfaces & interactive experiences',
    skills: [
      { name: 'HTML', prof: 90, color: '#FF5722' },
      { name: 'CSS', prof: 80, color: '#2196F3' },
      { name: 'JavaScript', prof: 80, color: '#FFEB3B' },
      { name: 'React', prof: 70, color: '#00E5FF' }
    ]
  },
  {
    category: 'Backend',
    icon: '⚙️',
    layer: 'SERVER LAYER',
    subtitle: 'API architecture, authentication & business logic',
    skills: [
      { name: 'Django', prof: 82, color: '#00E676' },
      { name: 'Python', prof: 90, color: '#2979FF' },
      { name: 'Node.js', prof: 65, color: '#76FF03' },
      { name: 'Express.js', prof: 60, color: '#FFFFFF' },
      { name: 'WebSocket', prof: 50, color: '#FF1744' }
    ]
  },
  {
    category: 'Database',
    icon: '🗄️',
    layer: 'DATA LAYER',
    subtitle: 'Schema design, queries & data modeling',
    skills: [
      { name: 'SQL', prof: 80, color: '#00E5FF' },
      { name: 'MongoDB', prof: 88, color: '#00E676' },
      { name: 'Mongoose', prof: 55, color: '#D50000' }
    ]
  },
  {
    category: 'Tools',
    icon: '🛠️',
    layer: 'DEV OPS',
    subtitle: 'Version control, IDE workflow & API testing',
    skills: [
      { name: 'Git', prof: 90, color: '#FF3D00' },
      { name: 'GitHub', prof: 95, color: '#FFFFFF' },
      { name: 'VS Code', prof: 95, color: '#2979FF' },
      { name: 'Thunder Client', prof: 88, color: '#D500F9' },
      { name: 'Figma', prof: 80, color: '#FF3D00' }
    ]
  },
  {
    category: 'Hosting',
    icon: '☁️',
    layer: 'DEPLOY LAYER',
    subtitle: 'Cloud deployment, CI/CD & server provisioning',
    skills: [
      { name: 'Vercel', prof: 85, color: '#FFFFFF' },
      { name: 'Railway', prof: 80, color: '#9E9E9E' },
      { name: 'Render', prof: 80, color: '#00E676' }
    ]
  },
  {
    category: 'Payments',
    icon: '💳',
    layer: 'INTEGRATION',
    subtitle: 'Payment gateway integration & transaction flows',
    skills: [
      { name: 'Razorpay', prof: 90, color: '#2979FF' }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 70, damping: 14 }
  }
};

const barVariants = {
  hidden: { width: 0 },
  visible: (prof) => ({
    width: `${prof}%`,
    transition: { duration: 1.2, ease: [0.25, 0.8, 0.25, 1], delay: 0.1 }
  })
};

// Numeric CountUp animation component
function AnimatedNumber({ value }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 1200; // ms
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing: easeOutQuad
      const ease = progress * (2 - progress);
      const current = Math.floor(ease * end);
      
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isInView]);

  return (
    <span ref={ref} className="font-mono text-xs font-bold text-white/70 group-hover:text-white transition-colors duration-300">
      {displayValue}%
    </span>
  );
}

// Individual Skill Card component with scoped hover and spotlight states
function SkillCard({ group }) {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="glass-panel rounded-3xl glow-border overflow-hidden relative group/card transition-all duration-300 bg-slate-950/40"
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.015,
        boxShadow: '0 20px 40px rgba(0, 245, 255, 0.06), inset 0 0 20px rgba(255, 255, 255, 0.03)',
        borderColor: 'rgba(0, 245, 255, 0.25)'
      }}
    >
      {/* Interactive Cursor Spotlight Background Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(350px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(0, 245, 255, 0.07), transparent 85%)`
        }}
      />

      {/* Decorative Grid Mesh Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none opacity-40 z-0"></div>

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          {/* Card Header */}
          <div className="px-7 pt-7 pb-5 border-b border-white/5 relative bg-slate-950/20">
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 group-hover/card:border-[#00F5FF]/40 group-hover/card:scale-105 transition-all duration-300">
                  <span className="text-lg">{group.icon}</span>
                  <span className="absolute -inset-0.5 rounded-xl bg-[#00F5FF]/5 opacity-0 group-hover/card:opacity-100 group-hover/card:animate-pulse transition-opacity duration-300 pointer-events-none"></span>
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#00F5FF] uppercase tracking-[0.2em] font-heading group-hover/card:text-white transition-colors duration-300">
                    {group.category}
                  </h3>
                  <span className="text-[9px] font-mono font-bold text-[#7C3AED] tracking-[0.15em] uppercase block">
                    {group.layer}
                  </span>
                </div>
              </div>
              
              {/* Tech details badge */}
              <div className="text-[9px] font-mono text-slate-500 uppercase bg-white/5 border border-white/10 rounded-md px-2 py-0.5 tracking-wider">
                ACTIVE // v1.0
              </div>
            </div>
            
            <p className="text-[10px] text-slate-400 leading-relaxed tracking-wide uppercase font-semibold">
              {group.subtitle}
            </p>
          </div>

          {/* Skills Rows */}
          <div className="px-7 py-6 flex flex-col gap-5.5">
            {group.skills.map((skill) => {
              const isOtherHovered = hoveredSkill !== null && hoveredSkill !== skill.name;
              const isCurrentHovered = hoveredSkill === skill.name;

              return (
                <div
                  key={skill.name}
                  className="group transition-all duration-300 relative"
                  style={{
                    opacity: isOtherHovered ? 0.35 : 1,
                    transform: isCurrentHovered ? 'translateX(6px)' : 'translateX(0px)'
                  }}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  {/* Row: Name and Value */}
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold tracking-wide transition-colors duration-300 ${isCurrentHovered ? 'text-[#00F5FF]' : 'text-slate-200'}`}>
                      {skill.name}
                    </span>
                    <AnimatedNumber value={skill.prof} />
                  </div>

                  {/* Progress bar track */}
                  <div className="w-full h-[5px] bg-white/5 rounded-full relative overflow-hidden">
                    <motion.div
                      className="h-full rounded-full relative"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}44, ${skill.color})`,
                        boxShadow: isCurrentHovered ? `0 0 10px ${skill.color}` : `0 0 4px ${skill.color}50`
                      }}
                      custom={skill.prof}
                      variants={barVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-40px" }}
                    />
                    {/* Glowing point at the end of the bar */}
                    {isCurrentHovered && (
                      <motion.div 
                        className="absolute top-0 bottom-0 w-2 bg-white rounded-full opacity-80 filter blur-[1px]"
                        style={{ left: `calc(${skill.prof}% - 8px)` }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.8 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card Footer */}
        <div className="px-7 py-4 flex items-center justify-between border-t border-white/5 bg-slate-950/30">
          <span className="text-[9px] font-mono text-slate-500 tracking-wider uppercase">
            {group.skills.length} {group.skills.length === 1 ? 'module' : 'modules'} active
          </span>
          <div className="flex items-center gap-1.5">
            {group.skills.map((s) => (
              <span
                key={s.name}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{ 
                  backgroundColor: s.color, 
                  boxShadow: `0 0 6px ${s.color}`,
                  transform: hoveredSkill === s.name ? 'scale(1.6)' : 'scale(1)',
                  opacity: hoveredSkill !== null && hoveredSkill !== s.name ? 0.35 : 1
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsGalaxy() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/20">
      {/* Ambient background blur blobs */}
      <div className="absolute top-[15%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#00F5FF]/5 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#EC4899]/5 filter blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-[#00F5FF] font-bold">Expertise & Stack</span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white mt-3 mb-6">
            Technical Skills
          </h2>
          <p className="text-[#CBD5E1] text-sm md:text-base leading-relaxed font-normal max-w-xl mx-auto">
            A specialized collection of frameworks, platforms, and methodologies engineered to build high-performance systems.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {SKILLS_DATA.map((group) => (
            <SkillCard key={group.category} group={group} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
