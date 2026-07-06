import React from 'react';

const PROJECTS = [
  {
    title: 'AI Voice Calling SaaS Platform',
    desc: 'AI-powered voice calling system handling real-time inbound/outbound calls via SIP/WebRTC. Integrated Deepgram STT, Gemini LLM, and ElevenLabs TTS for natural automated voice conversations.',
    tech: ['Python', 'LiveKit', 'Asterisk', 'Gemini AI', 'Deepgram', 'ElevenLabs', 'Django'],
    demo: '#',
    github: 'https://github.com/JohnWeslee97',
    color: '#00F5FF'
  },
  {
    title: 'Django ERD Studio Package',
    desc: 'Generate and visualize Django database Entity Relationship Diagrams automatically. Streamlines backend modeling.',
    tech: ['Python', 'React Flow', 'Flask'],
    demo: 'https://django-erd-website.vercel.app/',
    github: 'https://github.com/JohnWeslee97/django-erd-studio',
    color: '#092E20'
  },
  {
    title: 'LMS Platform',
    desc: 'Learning Management System. Integrated course catalogs, student dashboards, assignments tracking, and analytics.',
    tech: ['Python', 'Django', 'Sql', ],
    demo: '#',
    github: 'https://github.com/JohnWeslee97/Lms_website',
    color: '#4F46E5'
  },
  {
    title: 'Grace Charity Website',
    desc: 'Modern fundraising and donation system featuring Razorpay checkout, automated receipts, and webhooks.',
    tech: ['Python', 'Django', 'Razorpay API', 'HTML/CSS'],
    demo: 'https://gracesocialworldtrust.com/',
    github: 'https://github.com/JohnWeslee97',
    color: '#EC4899'
  },

   {
    title: 'E-Commerce Platform',
    desc: 'A premium online storefront featuring product filters, cart management, and stripe checkout integration.',
    tech: ['Html', 'Css', 'Java Script', 'React'],
    demo: 'https://casita-fashion.vercel.app/',
    github: 'https://github.com/JohnWeslee97/casita-ecommerce-website',
    color: '#F59E0B'
  },
  {
    title: 'WhatsApp Web Clone',
    desc: 'Real-time messaging application with live websockets connectivity, responsive UI drawer, and status previews.',
    tech: ['python','Django', 'WebSockets',  ],
    demo: '#',
    github: 'https://github.com/JohnWeslee97/Whatsapp_clone',
    color: '#06B6D4'
  },
 
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#00F5FF] font-bold">Featured Works</span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white mt-3 mb-6">
            Projects & Works
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto">
            High-fidelity applications focusing on clean codebases, performance, and functional user interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <div 
              key={idx} 
              className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between h-full group hover:border-[#00F5FF]/30 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,245,255,0.05)] transition-all duration-300 cursor-default"
            >
              {/* Image / Icon container */}
              <div 
                className="h-44 flex items-center justify-center relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.color}33, ${project.color}11)`
                }}
              >
                {/* Glow ring */}
                <div 
                  className="absolute w-24 h-24 rounded-full filter blur-xl opacity-20 group-hover:scale-125 transition-transform duration-500"
                  style={{ backgroundColor: project.color }}
                ></div>

                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white border border-white/10 group-hover:rotate-6 transition-transform duration-300"
                  style={{ backgroundColor: project.color }}
                >
                  <span className="font-extrabold text-sm">{project.title.charAt(0)}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-[#00F5FF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {project.desc}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                  <a 
                    href={project.demo} 
                    className="text-xs font-bold tracking-wide text-[#00F5FF] hover:text-white transition-colors flex items-center gap-1"
                  >
                    Live Demo
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a 
                    href={project.github} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold tracking-wide text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                  >
                    GitHub
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
