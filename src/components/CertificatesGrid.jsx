import React from 'react';

const CERTIFICATES = [
  { name: 'IBM Data Science', issuer: 'IBM / Coursera', date: '2025', desc: 'Data preparation, predictive modelling, pipeline architectures, machine learning frameworks, data visualization.' },
  { name: 'Amsol IoT', issuer: 'Amsol Learning', date: '2025', desc: 'Internet of Things sensor architectures, real-time networking, adrino and Rasberry pie.' },
  { name: 'GUVI UI/UX Design', issuer: 'GUVI IIT Madras Hub', date: '2025', desc: 'Figma wireframing, heuristic evaluations, interface design systems, component modeling.' },
  { name: 'NSDC Frontend Development', issuer: 'NSDC India', date: '2025', desc: 'Advanced React, responsive styling, React app deployment pipelines.' }
];

export default function CertificatesGrid() {
  return (
    <section id="certificates" className="py-20 relative overflow-hidden bg-slate-950/20">
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-12 text-gradient-primary">
          Credentials & Certificates
        </h2>
        <p className="text-center text-slate-400 max-w-xl mx-auto mb-16 text-sm">
          Hover over each credential card to flip it and view detailed course descriptions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATES.map((cert, index) => (
            <div key={index} className="card-flip-container h-[180px] w-full">
              <div className="card-flip-inner">
                {/* Front Side */}
                <div className="card-flip-front glass-panel p-6 flex flex-col justify-between items-center text-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#EC4899] flex items-center justify-center text-white mb-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">{cert.name}</h3>
                    <p className="text-[10px] text-[#00F5FF] font-semibold mt-1">{cert.issuer}</p>
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono">Issued {cert.date}</span>
                </div>

                {/* Back Side */}
                <div className="card-flip-back bg-slate-900 border border-[#7C3AED]/20 p-5 flex flex-col justify-center items-center text-center">
                  <h4 className="text-xs font-extrabold text-[#00F5FF] mb-2 uppercase tracking-widest">Key Training</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{cert.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
