import React, { useState } from "react";
import { ArrowUpRight, Send, Check } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const Footer = () => {
  const { personal } = portfolioData;
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail("");
    }, 4000);
  };

  return (
    <footer className="w-full border-t border-[var(--color-neutral-850)] bg-[var(--color-card)] mt-4">
      {/* Top CTA Banner */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-8 md:py-12 border-b border-[var(--color-neutral-850)]">
        <div className="bg-[var(--color-accent)] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_15px_40px_rgba(0, 229, 153,0.2)]">
          <div>
            <h3 className="font-display font-bold text-2xl md:text-4xl text-black leading-tight">
              Have a project in mind?
            </h3>
            <p className="text-black/75 text-sm md:text-base mt-2 max-w-md font-medium">
              I'm currently available for freelance work and full-time opportunities. Let's create something amazing together.
            </p>
          </div>

          <a
            className="inline-flex items-center justify-center font-bold transition-all duration-300 cursor-pointer px-7 py-4 text-sm gap-2 bg-black text-white hover:bg-neutral-900 rounded-xl flex-shrink-0 shadow-lg"
            href="#contact"
          >
            Start a Conversation <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a href="#home" className="inline-flex items-center gap-3 transition-transform hover:scale-105">
              <img
                src="/mohammad-logo-white.png"
                alt={personal.name}
                className="h-8 md:h-9 w-auto object-contain"
              />
            </a>
            
            <p className="text-[var(--color-neutral-500)] text-sm leading-relaxed max-w-xs">
              MERN Stack Developer building scalable web applications with clean code and modern design principles.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {["about", "education", "skills", "services", "experience", "projects", "contact"].map((sec) => (
                <li key={sec}>
                  <a
                    href={`#${sec}`}
                    className="text-sm text-[var(--color-neutral-500)] hover:text-white transition-colors capitalize"
                  >
                    {sec}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Connect
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--color-neutral-500)] hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--color-neutral-500)] hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--color-neutral-500)] hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-sm text-[var(--color-neutral-500)] hover:text-white transition-colors"
                >
                  Email Me
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Resources
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href={personal.resumeUrl}
                  download={personal.resumeName}
                  className="text-sm text-[var(--color-neutral-500)] hover:text-white transition-colors"
                >
                  Download Resume
                </a>
              </li>
              <li>
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--color-neutral-500)] hover:text-white transition-colors"
                >
                  View Source Code
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Stay Updated
            </h4>
            <p className="text-[var(--color-neutral-500)] text-xs leading-relaxed">
              Drop your email to receive my resume or schedule a quick call.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2 mt-1 relative">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-[var(--color-neutral-900)] border border-[var(--color-neutral-850)] rounded-lg px-3 py-2.5 text-xs text-white placeholder-[var(--color-neutral-500)] focus:outline-none focus:border-[var(--color-accent)] transition-colors min-w-0"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-lg bg-[var(--color-accent)] text-black flex items-center justify-center hover:brightness-110 transition-all flex-shrink-0 cursor-pointer"
                aria-label="Subscribe"
              >
                {subscribed ? <Check size={16} /> : <Send size={14} />}
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-[var(--color-neutral-850)]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-[var(--color-neutral-500)] text-xs text-center font-mono">
            © {new Date().getFullYear()} {personal.name}. All rights reserved. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
