import React from 'react';

const ACHIEVEMENTS = [
  { title: 'Silver Grade', event: 'Web Scraping Hackathon', desc: 'Constructed custom multi-threaded Python scrapers extracting structured datasets from highly dynamic paginated targets.' },
  { title: '2nd Prize Winner', event: 'Debugging Competition', desc: 'Identified and patched performance bottlenecks, security vulnerabilities, and system logic bugs under time trial parameters.' },
  { title: 'Participant Badge', event: 'GUVI UI/UX Design Hack', desc: 'Collaborated on user research, user journey flows, and high-fidelity prototype dashboard layouts in Figma.' }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative overflow-hidden bg-slate-950/30">
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-12 text-gradient-primary">
          Hackathons & Achievements
        </h2>
        <p className="text-center text-slate-400 max-w-xl mx-auto mb-16 text-sm">
          A showcase of competitive checkpoints in programming, debugging, and systems layout challenges.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACHIEVEMENTS.map((ach, index) => (
            <div key={index} className="glass-panel p-6 rounded-2xl glow-border flex flex-col justify-between hover:scale-[1.03] transition-transform duration-300">
              <div>
                <span className="text-2xl mb-4 block">🏆</span>
                <h3 className="text-lg font-bold text-white mb-1">{ach.title}</h3>
                <h4 className="text-xs text-[#00F5FF] font-semibold tracking-wide uppercase">{ach.event}</h4>
                <p className="text-xs text-slate-400 mt-4 leading-relaxed">{ach.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
