import React from 'react';
import { motion } from 'framer-motion';

const STEPS = [
  { title: 'Student', desc: 'Computer Science Graduate', info: 'Acquired foundational training in algorithms, systems engineering, databases, and structural coding paradigms.' },
  { title: 'Web Intern', desc: 'Amsol Pvt Ltd', info: 'Built Avadi Corporation Grievance Portal using PHP, MySQL, JavaScript, and responsive design systems.' },
  { title: 'Backend Developer', desc: 'M7 Corporation', info: 'Designed database schemas, built payment verification pipelines with Razorpay API, and developed core LMS features.' },
  { title: 'Full Stack Developer', desc: 'Django', info: 'Building advanced React interfaces, Python APIs, automation pipelines, and high-performance server integrations.' },
  { title: 'AI Voice agent developer ', desc: 'Python, LiveKit, Asterisk, Gemini AI, Deepgram, ElevenLabs', info: 'Built an AI-powered voice calling system that handles real-time inbound and outbound phone calls using SIP and WebRTC. Integrated Deepgram STT, Gemini LLM, and ElevenLabs TTS to enable natural voice conversations with automated call handling and transcript generation.' }
];


// Generate simple positions for floating background stardust particles
const PARTICLES = [
  { x: "10%", y: "20%", size: 6, delay: 0 },
  { x: "85%", y: "15%", size: 4, delay: 1.5 },
  { x: "25%", y: "60%", size: 8, delay: 0.8 },
  { x: "70%", y: "75%", size: 5, delay: 2.2 },
  { x: "40%", y: "45%", size: 6, delay: 1.1 },
  { x: "15%", y: "85%", size: 7, delay: 3 },
  { x: "80%", y: "55%", size: 5, delay: 0.4 },
  { x: "50%", y: "90%", size: 4, delay: 1.8 }
];

export default function CareerMap() {
  return (
    <section id="journey" className="py-24 bg-[#020617]/70 relative overflow-hidden">
      
      {/* --- Ambient Background Motion Effects --- */}
      
      {/* Floating Aurora Orb 1 */}
      <motion.div 
        className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] filter blur-[100px] opacity-15 pointer-events-none"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '10%', left: '15%' }}
      />

      {/* Floating Aurora Orb 2 */}
      <motion.div 
        className="absolute w-96 h-96 rounded-full bg-gradient-to-tr from-[#EC4899] to-[#06B6D4] filter blur-[110px] opacity-10 pointer-events-none"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ bottom: '15%', right: '10%' }}
      />

      {/* Floating Stardust Particles */}
      {PARTICLES.map((p, idx) => (
        <motion.div
          key={idx}
          className="absolute rounded-full bg-[#00F5FF]/40 pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            boxShadow: `0 0 10px #00F5FF`
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.9, 0.2],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 6 + (idx % 3),
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* --- Journey Content Section --- */}
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-12 text-gradient-primary">
          My Journey Map
        </h2>
        <p className="text-center text-slate-400 max-w-xl mx-auto mb-16 text-sm">
          Follow the progress path showcasing engineering checkpoints and systems training timeline.
        </p>

        {/* Map visualization */}
        <div className="relative flex flex-col items-center justify-center py-10">
          
          {/* Animated Central Glowing Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-slate-900">
            <motion.div 
              className="w-full h-full bg-gradient-to-b from-[#4F46E5] via-[#7C3AED] to-[#EC4899]"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>

          <div className="w-full max-w-4xl space-y-16 relative">
            {STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className={`flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Content card with slide-in animation */}
                  <motion.div 
                    className="w-full md:w-1/2 px-4 py-2"
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: idx * 0.1 }}
                  >
                    <div className="glass-panel p-6 rounded-2xl glow-border hover:-translate-y-1 transition-all duration-300">
                      <span className="text-[10px] uppercase tracking-widest text-[#00F5FF] font-bold">Step 0{idx + 1}</span>
                      <h3 className="text-lg font-bold text-white mt-1">{step.title}</h3>
                      <h4 className="text-xs text-[#7C3AED] font-semibold mt-0.5">{step.desc}</h4>
                      <p className="text-xs text-slate-400 mt-3.5 leading-relaxed">{step.info}</p>
                    </div>
                  </motion.div>

                  {/* Centered target node with pop animation */}
                  <div className="relative my-4 md:my-0 flex items-center justify-center z-10">
                    <motion.div 
                      className="w-6 h-6 rounded-full bg-slate-950 border-2 border-[#7C3AED] flex items-center justify-center shadow-[0_0_10px_#7C3AED]"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", stiffness: 200, delay: idx * 0.15 }}
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-[#00F5FF] animate-pulse"></div>
                    </motion.div>
                  </div>

                  {/* Empty space filler for desktop spacing alignment */}
                  <div className="hidden md:block w-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
