import React, { useEffect, useState, useRef } from 'react';

export default function CommandPalette({ isOpen, setIsOpen }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const commands = [
    { name: 'View Featured Work', desc: 'Jump to projects gallery', action: () => handleNavigate('#projects') },
    { name: 'Get in Touch', desc: 'Scroll to contact form', action: () => handleNavigate('#contact') },
    { name: 'About & Story', desc: 'Who is V. John Weslee?', action: () => handleNavigate('#about') },
    { name: 'Interactive Career Journey Map', desc: 'View career nodes', action: () => handleNavigate('#journey') },
    { name: 'Download Professional Resume', desc: 'PDF file direct link', action: () => alert('Resume Download Triggered!') },
    { name: 'Check Skills Galaxy', desc: 'Interactive skill node cloud', action: () => handleNavigate('#skills') },
  ];

  const handleNavigate = (hash) => {
    setIsOpen(false);
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.toLowerCase()) ||
    cmd.desc.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[10000] flex items-start justify-center pt-24 px-4 bg-slate-950/70 backdrop-blur-md"
      onClick={() => setIsOpen(false)}
    >
      <div 
        className="w-full max-w-xl rounded-xl glass-panel-glow shadow-2xl overflow-hidden border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none"
            placeholder="Type a command or search sections..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-slate-800/80 rounded border border-white/10">ESC</kbd>
        </div>

        {/* Command list */}
        <div className="max-h-72 overflow-y-auto p-2">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, index) => (
              <button
                key={index}
                className="w-full flex flex-col text-left px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-[#00F5FF] transition-all group"
                onClick={cmd.action}
              >
                <span className="text-sm font-semibold text-white group-hover:text-[#00F5FF]">{cmd.name}</span>
                <span className="text-xs text-slate-400 group-hover:text-slate-300 mt-0.5">{cmd.desc}</span>
              </button>
            ))
          ) : (
            <div className="text-center py-6 text-sm text-slate-500">No commands found matching "{query}"</div>
          )}
        </div>

        {/* Command footer */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900/40 border-t border-white/5 text-[10px] text-slate-500">
          <span>Tip: Use ↑ ↓ to navigate, ↵ to select</span>
          <span>Press <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-white/5">Ctrl + K</kbd> anytime</span>
        </div>
      </div>
    </div>
  );
}
