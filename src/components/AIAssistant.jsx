import React, { useState, useRef, useEffect } from 'react';

const QUESTIONS = [
  { q: "What is John's primary expertise?", a: "V. John Weslee is a Full Stack Developer specializing in Python, Django for scalable backend systems, and React for modern interactive interfaces." },
  { q: "Tell me about his work experience.", a: "He worked as a Backend Developer at M7 Corporation, building learning management systems and charity platforms with Django & Razorpay. He was also a Web Developer Intern at Amsol Pvt Ltd, building government grievance systems." },
  { q: "What projects has he built?", a: "Key projects include: 'Django ERD Studio Package' (a database visualizer), a Learning Management System (LMS), Grace Charity Website (with payments integration), and a real-time WhatsApp Clone." },
  { q: "How can I contact him?", a: "You can send him a message through the contact form on this page or email him directly. Or click the LinkedIn icon to connect!" }
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I am John's AI assistant. Ask me anything about his projects, experience, or skills!", isBot: true }
  ]);
  const messagesEndRef = useRef(null);

  const handleQuestionSelect = (qObj) => {
    // Add user message
    setMessages(prev => [...prev, { text: qObj.q, isBot: false }]);
    
    // Simulate AI thinking and replying
    setTimeout(() => {
      setMessages(prev => [...prev, { text: qObj.a, isBot: true }]);
    }, 400);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Toggle Button */}
      <button 
        className="w-14 h-14 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#EC4899] flex items-center justify-center text-white shadow-lg shadow-[#7C3AED]/30 hover:scale-110 active:scale-95 transition-all cursor-pointer border border-white/20"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="AI Assistant"
      >
        <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          )}
        </svg>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-18 right-0 w-80 sm:w-96 h-[450px] rounded-2xl glass-panel-glow shadow-2xl overflow-hidden flex flex-col border border-[#00F5FF]/20 animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-slate-900 to-slate-950 border-b border-white/5 flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#00F5FF] shadow-[0_0_8px_#00F5FF]"></div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Weslee AI Assistant</h4>
              <p className="text-[10px] text-slate-400">Offline Intelligence Agent</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-grow p-4 overflow-y-auto space-y-3 flex flex-col">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                  msg.isBot 
                    ? 'bg-slate-800/60 text-slate-250 self-start border border-white/5' 
                    : 'bg-[#7C3AED] text-white self-end'
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick options */}
          <div className="p-3 bg-slate-950/80 border-t border-white/5 space-y-1.5">
            <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-500 block mb-1">Frequently Asked Questions:</span>
            <div className="flex flex-wrap gap-1">
              {QUESTIONS.map((qObj, index) => (
                <button
                  key={index}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 hover:text-[#00F5FF] text-slate-300 transition-colors text-left border border-white/5"
                  onClick={() => handleQuestionSelect(qObj)}
                >
                  {qObj.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
