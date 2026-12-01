import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, BookOpen } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const Education = () => {
  const { education } = portfolioData;

  // Generate 10x6 dot matrix
  const dots = [];
  for (let y = 10; y <= 110; y += 20) {
    for (let x = 10; x <= 190; x += 20) {
      dots.push({ x, y });
    }
  }

  return (
    <section id="education" className="w-full border-t border-[var(--color-neutral-850)] py-12 md:py-16 bg-[#0A1F1A]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="accent-line" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-neutral-400)]">
              Education
            </span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight mb-8 md:mb-12 max-w-2xl text-white">
            Academic <span className="text-outline">Background</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start max-w-7xl mx-auto">
          
          {/* Left Column: Graphic and Journey Statement */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/3 flex flex-col items-start pt-4"
          >
            <div className="w-8 h-[2px] bg-[var(--color-accent)] mb-8" />
            <p className="text-xl text-gray-300 leading-loose font-light mb-12 max-w-sm">
              My academic journey that built the{" "}
              <span className="text-[var(--color-accent)] font-normal">foundation</span>{" "}
              for everything I create.
            </p>

            {/* Geometric Dot Matrix Circuit */}
            <div className="relative w-full max-w-[240px] mt-4">
              <svg
                viewBox="0 0 200 120"
                className="w-full h-auto overflow-visible opacity-90 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              >
                {/* Background Dots */}
                {dots.map((d, i) => (
                  <circle
                    key={i}
                    cx={d.x}
                    cy={d.y}
                    r="1.5"
                    fill="rgba(255,255,255,0.15)"
                  />
                ))}

                {/* Circuit Glowing Path with animated electric flow */}
                <path
                  d="M 10 90 L 50 90 L 50 70 L 90 70 L 90 50 L 130 50 L 130 30 L 150 30 L 170 10"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  className="animate-circuit-flow"
                  style={{ filter: "drop-shadow(0 0 6px var(--color-accent))" }}
                />

                {/* Glowing Nodes along circuit */}
                <circle cx="50" cy="90" r="2.5" fill="var(--color-accent)" style={{ filter: "drop-shadow(0 0 5px var(--color-accent))" }} />
                <circle cx="90" cy="70" r="2.5" fill="var(--color-accent)" style={{ filter: "drop-shadow(0 0 5px var(--color-accent))" }} />
                <circle cx="130" cy="50" r="2.5" fill="var(--color-accent)" style={{ filter: "drop-shadow(0 0 5px var(--color-accent))" }} />
                <circle cx="170" cy="10" r="4.5" fill="var(--color-accent)" style={{ filter: "drop-shadow(0 0 8px var(--color-accent))" }} />
              </svg>
            </div>
          </motion.div>

          {/* Right Column: Academic Degree Card */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.15, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-2/3"
          >
            <div className="bg-[#052E26]/80 border border-white/10 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start relative hover:border-[var(--color-accent)]/50 hover:shadow-[0_20px_45px_rgba(0,229,153,0.18)] hover:-translate-y-1.5 transition-all duration-500 backdrop-blur-xl group cursor-default">
              
              {/* Graduation Icon with Glowing Stem */}
              <div className="flex-shrink-0 relative">
                <div className="w-16 h-16 rounded-xl border border-[var(--color-accent)]/30 flex items-center justify-center bg-[#052E26] shadow-inner group-hover:scale-105 transition-transform duration-300">
                  <GraduationCap className="w-7 h-7 text-[var(--color-accent)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[1px] h-4 bg-[var(--color-accent)]" />
                <div className="absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_8px_var(--color-accent)] animate-ping" />
              </div>

              {/* Main Qualification Details */}
              <div className="flex-grow flex flex-col pr-0 md:pr-8 md:border-r border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] text-[var(--color-accent)] font-bold tracking-[0.2em] uppercase">
                    Qualification
                  </span>
                  <div className="w-6 h-[1px] bg-[var(--color-accent)]" />
                </div>

                <h3 className="font-display font-medium text-2xl md:text-3xl text-white mb-8 leading-snug group-hover:text-[var(--color-accent)] transition-colors duration-300">
                  {education.qualification}
                </h3>

                <div className="w-full h-[1px] bg-white/5 mb-8" />

                <span className="text-[10px] text-gray-500 font-bold tracking-[0.2em] uppercase mb-2">
                  University / Institute
                </span>
                <p className="text-gray-300 font-medium mb-1 text-base">
                  {education.university}
                </p>
                <p className="text-gray-500 text-sm">
                  {education.location}
                </p>
              </div>

              {/* Timeline Status */}
              <div className="flex-shrink-0 flex flex-col items-start md:items-center justify-center pt-4 md:pt-0 pl-0 md:pl-4 min-w-[120px]">
                <Calendar className="w-6 h-6 text-[var(--color-accent)] mb-6 group-hover:scale-115 transition-transform duration-300" />
                <span className="text-[10px] text-[var(--color-accent)] font-bold tracking-[0.2em] uppercase mb-3">
                  July 2024
                </span>
                <span className="font-display font-black text-3xl md:text-4xl text-[var(--color-accent)] tracking-tight animate-emerald-shimmer">
                  Present
                </span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Education;
