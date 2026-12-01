import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Rocket,
  User,
  Target,
  ArrowUpRight,
  Calendar,
  Layers,
  Star
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const About = () => {
  const { personal, stats } = portfolioData;

  const featureIcons = {
    code: <Code2 className="w-4 h-4 transition-colors" />,
    rocket: <Rocket className="w-4 h-4 transition-colors" />,
    user: <User className="w-4 h-4 transition-colors" />,
    target: <Target className="w-4 h-4 transition-colors" />
  };

  const statIcons = [
    <Calendar className="w-4 h-4 text-[var(--color-accent)]" />,
    <Code2 className="w-4 h-4 text-[var(--color-accent)]" />,
    <Layers className="w-4 h-4 text-[var(--color-accent)]" />,
    <Star className="w-4 h-4 text-[var(--color-accent)]" />
  ];

  return (
    <section id="about" className="w-full relative pt-12 md:pt-16 pb-8 md:pb-12 overflow-hidden bg-[#0A1F1A]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-8 md:gap-14 relative">
          
          {/* Main Top Grid */}
          <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-12 lg:gap-8">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col justify-center relative z-20 py-6 px-4 sm:px-8 rounded-3xl bg-black/30 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none lg:px-0 lg:py-8 border border-white/5 lg:border-none"
            >
              
              {/* Tag */}
              <div className="flex items-center gap-4 mb-6">
                <div className="accent-line" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-neutral-400)]">
                  About Me
                </span>
              </div>

              {/* Title */}
              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight mb-8 max-w-2xl text-white">
                More than <span className="text-outline">just code</span>
              </h2>

              {/* Bio Paragraphs */}
              <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mb-12 pl-6 border-l-2 border-white/10">
                I'm <strong className="text-[var(--color-accent)] font-semibold">{personal.name}</strong>, a MERN stack developer based in {personal.location}.
                <br /><br />
                {personal.fullBio}
              </p>

              {/* 4 Feature Badges with Relaxed Staggered Entrance */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                {portfolioData.aboutCards.map((card, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.12,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="flex flex-col items-start gap-3 group p-2.5 -m-2.5 rounded-2xl hover:bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 cursor-default"
                  >
                    <div className="w-10 h-10 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center border border-[var(--color-accent)]/20 group-hover:scale-115 group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all duration-300 shadow-sm">
                      {featureIcons[card.icon]}
                    </div>
                    <div>
                      {/* Green color letter as requested by user */}
                      <h4 className="text-[var(--color-accent)] text-sm font-semibold mb-1 group-hover:brightness-110 transition-colors">
                        {card.title}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed group-hover:text-gray-400 transition-colors">
                        {card.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual Image & Organic Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 1.15, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 relative min-h-[480px] lg:min-h-[580px] w-full flex flex-col items-center justify-end pb-0"
            >
              
              {/* Organic Blob Frame */}
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[400px] lg:max-w-[440px] aspect-[1/1.05] bg-gradient-to-br from-[#052E26] to-[#0A1F1A] border border-[var(--color-accent)]/20 z-10 animate-pulse-subtle"
                style={{
                  borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
                  boxShadow:
                    "inset 2px 0px 10px -2px rgba(0, 229, 153, 0.25), -1px 1px 0px 0px rgba(0, 229, 153, 0.6)"
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 80% 50%, rgba(0, 229, 153,0.12) 0%, transparent 60%)",
                    borderRadius: "inherit"
                  }}
                />
                
                {/* Top Corner Arrow Circle */}
                <a
                  href="#contact"
                  className="absolute top-8 right-6 lg:right-10 z-20 w-11 h-11 rounded-full border border-[var(--color-accent)]/30 flex items-center justify-center text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-black hover:scale-110 transition-all duration-300 cursor-pointer shadow-md"
                  aria-label="Connect"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>

              {/* Cutout Portrait Image with Gentle Breathing Animation */}
              <div className="relative w-full max-w-[480px] flex justify-center items-end pointer-events-none z-20 animate-float-gentle">
                <img
                  src={personal.aboutPortrait || "/mohammad-coding-cutout.png"}
                  alt={personal.name}
                  className="w-[90%] sm:w-[95%] h-auto object-contain object-bottom drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)] filter contrast-105"
                />
              </div>

              {/* Bottom Fade Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A1F1A] via-[#0A1F1A]/80 to-transparent z-40 pointer-events-none" />

              {/* Handwritten Signature with neon glow */}
              <div className="absolute bottom-4 right-4 lg:right-8 z-50 transform rotate-[-3deg] animate-emerald-shimmer">
                <span className="font-signature text-4xl sm:text-5xl text-[var(--color-accent)] whitespace-nowrap block mb-1 font-normal opacity-95">
                  {personal.name}
                </span>
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-60" />
              </div>
            </motion.div>
          </div>

          {/* Powerful Statistics Bar with Relaxed Scroll Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 45, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full mt-6 bg-[#052E26]/60 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden relative flex flex-col lg:flex-row shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
          >
            {/* Left title */}
            <div className="lg:w-[28%] p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/5 flex items-center justify-center lg:justify-start">
              <p className="text-white/80 text-lg lg:text-xl font-light leading-relaxed text-center lg:text-left w-full">
                We speak with our powerful statistics.
              </p>
            </div>

            {/* Right 4 stats */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 lg:p-10 relative z-10">
              {stats.map((item, idx) => (
                <div key={idx} className="flex flex-col group cursor-default hover:-translate-y-1 transition-transform duration-300">
                  <span className="font-display font-bold text-4xl lg:text-5xl text-white group-hover:text-[var(--color-accent)] mb-2 tracking-tight transition-colors duration-300 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    {item.value}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="text-[var(--color-accent)] group-hover:scale-115 transition-transform duration-300">
                      {statIcons[idx]}
                    </div>
                    <span className="text-gray-400 group-hover:text-gray-300 text-sm transition-colors">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Background SVG wave detail */}
            <div className="absolute right-0 top-0 bottom-0 w-32 pointer-events-none opacity-20 hidden md:block">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[var(--color-accent)]" preserveAspectRatio="none">
                <path d="M100,0 C80,20 60,80 100,100" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M100,10 C85,30 65,90 100,110" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M100,20 C90,40 70,100 100,120" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
