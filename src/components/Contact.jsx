import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
  Clock,
  MessageSquare
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const Contact = () => {
  const { personal } = portfolioData;
  const [selectedService, setSelectedService] = useState("Full Stack MERN");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const serviceOptions = [
    "Full Stack MERN",
    "Web Application",
    "Backend & REST APIs",
    "Frontend & UI/UX",
    "Consulting / Freelance"
  ];

  // Dynamic Live IST Time
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        });
        setCurrentTime(`${timeStr} IST`);
      } catch {
        setCurrentTime("IST (UTC+5:30)");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/c9f5a68e32b1b55a27d7683837169df3", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Service: selectedService,
          Message: formData.message,
          _subject: `New Client Inquiry from ${formData.name} - ${selectedService}`,
          _template: "table",
          _captcha: "false"
        })
      });

      const data = await response.json();
      if (response.ok || data.success === "true" || data.success === true) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error(data.message || "Failed to deliver message");
      }
    } catch (err) {
      console.error("Contact submission error:", err);
      setError("Could not send automatically. Click below to email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-12 md:py-16 overflow-hidden bg-[#0A1F1A]"
    >
      {/* Hanging Lamp with Swaying Animation & Radiant Emerald Light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-0 pointer-events-none flex flex-col items-center -mt-6 md:-mt-8 animate-lamp-sway">
        <img
          src="/bulb.png"
          alt="Hanging Lamp"
          className="w-20 md:w-28 h-auto object-contain relative z-10 drop-shadow-[0_15px_30px_rgba(0,229,153,0.35)]"
        />
        {/* Soft, blended radiant emerald glow cone */}
        <div
          className="w-[500px] md:w-[750px] h-[450px] md:h-[650px] rounded-full blur-[110px] pointer-events-none opacity-40 mix-blend-screen"
          style={{
            background: "radial-gradient(circle at 50% 10%, rgba(0, 229, 153, 0.4) 0%, rgba(5, 46, 38, 0.2) 55%, transparent 80%)"
          }}
        />
      </div>

      {/* Subtle Background Watermark Text */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 text-[12vw] font-display font-black text-white/[0.02] pointer-events-none select-none tracking-tighter mix-blend-plus-lighter z-0 whitespace-nowrap">
        CONTACT
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8 md:gap-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="accent-line" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-neutral-400)]">
              Contact
            </span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight text-white mb-3">
            Get in <span className="text-outline">Touch</span>
          </h2>

          <p className="text-sm md:text-base text-gray-400 max-w-xl font-light">
            Have a project in mind, an opportunity to discuss, or just want to connect? Send a message and let's create something exceptional together.
          </p>
        </motion.div>

        {/* Content Split: Direct Details on Left, Interactive Form on Right */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Left Column (5 Cols): Availability & Direct Contact Hub */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-5"
          >
            
            {/* Availability Status Banner with Ping Animation */}
            <div className="p-5 rounded-2xl bg-[#052E26]/80 border border-[var(--color-accent)]/20 backdrop-blur-xl shadow-lg flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-accent)]" />
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-accent)]">
                  Available for new projects
                </span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed font-light">
                Currently taking on freelance projects and full-time engineering roles. Typical response time is under 2 hours.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="flex flex-col gap-3.5">

              {/* Email Card with 1-Click Copy */}
              <div className="p-4 rounded-2xl bg-[#052E26]/50 border border-white/10 hover:border-[var(--color-accent)]/50 hover:shadow-[0_10px_25px_rgba(0,229,153,0.12)] hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-xl group flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-accent)] group-hover:scale-110 group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all duration-300 shrink-0 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs text-gray-400 font-mono">Email Address</span>
                    <span className="text-white font-medium text-xs sm:text-sm truncate group-hover:text-[var(--color-accent)] transition-colors">
                      {personal.email}
                    </span>
                  </div>
                </a>

                {/* Copy Button */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-[var(--color-accent)]/20 text-gray-300 hover:text-[var(--color-accent)] transition-all cursor-pointer border border-white/10 shrink-0"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[var(--color-accent)]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* WhatsApp & Call Card */}
              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#052E26]/50 border border-white/10 hover:border-[var(--color-accent)]/50 hover:shadow-[0_10px_25px_rgba(0,229,153,0.12)] hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-xl group flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-accent)] group-hover:scale-110 group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all duration-300 shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs text-gray-400 font-mono">Call / WhatsApp</span>
                    <span className="text-white font-medium text-xs sm:text-sm group-hover:text-[var(--color-accent)] transition-colors">
                      {personal.phone}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 text-gray-400 group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </a>

              {/* Location & Timezone Card */}
              <div className="p-4 rounded-2xl bg-[#052E26]/50 border border-white/10 backdrop-blur-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-accent)] shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs text-gray-400 font-mono">Base Location</span>
                    <span className="text-white font-medium text-xs sm:text-sm">
                      {personal.location}
                    </span>
                  </div>
                </div>

                {/* Live Clock Badge */}
                {currentTime && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-[11px] font-mono text-emerald-300 shrink-0">
                    <Clock className="w-3 h-3 text-[var(--color-accent)]" />
                    <span>{currentTime}</span>
                  </div>
                )}
              </div>

            </div>

            {/* Social Network Profiles */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs font-mono text-gray-400 mr-1">Social:</span>
              
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[var(--color-accent)]/40 hover:-translate-y-0.5 text-xs font-medium text-white transition-all group"
                aria-label="GitHub Profile"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-accent)] transition-colors">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[var(--color-accent)]/40 hover:-translate-y-0.5 text-xs font-medium text-white transition-all group"
                aria-label="LinkedIn Profile"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-accent)] transition-colors">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[var(--color-accent)]/40 hover:-translate-y-0.5 text-xs font-medium text-white transition-all group"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-accent)] transition-colors" />
                <span>WhatsApp</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column (7 Cols): High-End Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 1.15, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="w-full bg-[#052E26]/80 border border-white/10 hover:border-white/15 rounded-3xl p-6 sm:p-8 md:p-10 backdrop-blur-2xl relative shadow-[0_25px_60px_rgba(0,0,0,0.6)] flex flex-col justify-between h-full min-h-[460px]">
              
              {/* Subtle Ambient Radial Highlight along Top Edge */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/50 to-transparent pointer-events-none" />

              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center py-12 text-center animate-fade-in my-auto">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/40 flex items-center justify-center mb-5 shadow-[0_0_25px_rgba(0,229,153,0.3)] animate-bounce">
                    <CheckCircle2 className="w-8 h-8 text-[var(--color-accent)]" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-gray-300 text-sm max-w-sm mb-6 leading-relaxed font-light">
                    Thank you, <strong className="text-white font-semibold">{formData.name || "friend"}</strong>! Your inquiry has been sent directly to <span className="text-[var(--color-accent)] font-medium">{personal.email}</span>. Mohammad will review your request and reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--color-accent)] hover:border-[var(--color-accent)]/40 transition-all cursor-pointer"
                  >
                    <span>Send another message</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
                  
                  {/* Service Selector Tabs */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300/80">
                      // What can I help you build?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {serviceOptions.map((srv) => (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => setSelectedService(srv)}
                          className={`text-xs px-3.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
                            selectedService === srv
                              ? "bg-[var(--color-accent)] border-[var(--color-accent)] text-black font-bold shadow-[0_0_15px_rgba(0,229,153,0.3)] scale-[1.03]"
                              : "bg-[#0A1F1A]/80 border-white/10 text-gray-300 hover:text-white hover:border-white/25"
                          }`}
                        >
                          {srv}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name & Email in 2 Column Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-mono text-gray-400">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        required
                        className="w-full bg-[#0A1F1A]/90 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 transition-all text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-mono text-gray-400">Your Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        required
                        className="w-full bg-[#0A1F1A]/90 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 transition-all text-sm"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="flex flex-col gap-1.5 flex-grow">
                    <label className="text-xs font-mono text-gray-400">Project Details / Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, timeline, and goals..."
                      required
                      rows={4}
                      className="w-full flex-grow min-h-[120px] bg-[#0A1F1A]/90 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 transition-all resize-none text-sm leading-relaxed"
                    />
                  </div>

                  {/* Error Notification Banner with Direct Mail Fallback */}
                  {error && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                      <span>{error}</span>
                      <a
                        href={`mailto:${personal.email}?subject=Project Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`}
                        className="underline text-[var(--color-accent)] font-semibold whitespace-nowrap"
                      >
                        Send via Mail App →
                      </a>
                    </div>
                  )}

                  {/* High-Performance Submit Button with Neon Shimmer on hover */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-13 rounded-xl mt-1 font-bold text-sm tracking-wide text-black bg-[var(--color-accent)] hover:brightness-110 hover:shadow-[0_0_35px_rgba(0,229,153,0.5)] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,229,153,0.35)] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span>Delivering to Mohammad...</span>
                        <Loader2 className="w-4 h-4 animate-spin text-black" />
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4 ml-1" />
                      </>
                    )}
                  </button>

                  <div className="text-[11px] font-mono text-center text-gray-500">
                    🔒 Messages sent securely to {personal.email}. No spam guaranteed.
                  </div>

                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;