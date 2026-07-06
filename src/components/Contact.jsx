import React, { useState } from 'react';
import { DiGithubBadge } from 'react-icons/di';
import { FaLinkedinIn, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    // Get Web3Forms access key from environment variables or use a default string
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    if (accessKey === "YOUR_ACCESS_KEY_HERE") {
      setIsSubmitting(false);
      setSubmitError("Web3Forms Access Key is missing. Please create a .env file with VITE_WEB3FORMS_ACCESS_KEY or update the code.");
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: `${formData.name} via Portfolio Form`
        })
      });

      const result = await response.json();
      if (result.success) {
        setIsSent(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitError(result.message || "Failed to send message. Please try again later.");
      }
    } catch (err) {
      setSubmitError("An error occurred while sending your message. Please check your network and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text Info */}
          <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
            <span className="text-xs uppercase tracking-[0.2em] text-[#00F5FF] font-bold">Contact</span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white mt-3 mb-6">
              Let's Create <span className="text-gradient-primary">Exceptional</span> Systems
            </h2>
            <p className="text-slate-400 text-sm md:text-base mb-10 leading-relaxed">
              Have a web application project, automation script, or job opportunity? Drop me a message and let's configure the specifications.
            </p>

            {/* Social Handles */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <a 
                href="https://github.com/JohnWeslee97" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 hover:border-[#00F5FF]/30 hover:scale-110 flex items-center justify-center text-white text-xl transition-all"
                title="GitHub"
              >
                <DiGithubBadge />
              </a>
              <a 
                href="https://www.linkedin.com/in/johnwesleev/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 hover:border-[#7C3AED]/30 hover:scale-110 flex items-center justify-center text-white text-base transition-all"
                title="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=johnweslee07@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 hover:border-[#EC4899]/30 hover:scale-110 flex items-center justify-center text-white text-base transition-all"
                title="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Right Column Form Card */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-3xl glow-border relative overflow-hidden">
              {isSent ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#00F5FF]/10 flex items-center justify-center text-3xl mb-6 text-[#00F5FF] animate-bounce">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Dispatched!</h3>
                  <p className="text-xs text-slate-400 max-w-sm mb-8">
                    Your request has been routed successfully. I will review and reply shortly.
                  </p>
                  <button 
                    type="button" 
                    onClick={() => setIsSent(false)} 
                    className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-wider text-[#00F5FF]"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter name"
                        className="px-4 py-3 rounded-xl bg-slate-950/50 border border-white/10 focus:border-[#00F5FF]/50 focus:outline-none text-xs text-white placeholder-slate-600"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="name@example.com"
                        className="px-4 py-3 rounded-xl bg-slate-950/50 border border-white/10 focus:border-[#00F5FF]/50 focus:outline-none text-xs text-white placeholder-slate-600"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="Project details, support request, etc."
                      className="px-4 py-3 rounded-xl bg-slate-950/50 border border-white/10 focus:border-[#00F5FF]/50 focus:outline-none text-xs text-white placeholder-slate-600"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Message</label>
                    <textarea 
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell me about your project specifications..."
                      className="px-4 py-3 rounded-xl bg-slate-950/50 border border-white/10 focus:border-[#00F5FF]/50 focus:outline-none text-xs text-white placeholder-slate-600 resize-none"
                    ></textarea>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] text-center font-medium">
                      ⚠️ {submitError}
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#EC4899] text-white text-xs font-bold uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                  >
                    <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                    <span 
                      className={`inline-block transition-transform duration-700 ${isSubmitting ? 'translate-x-32 -translate-y-32 opacity-0' : ''}`}
                    >
                      ✈
                    </span>
                  </button>
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
