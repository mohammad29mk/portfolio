import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const Experience = () => {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="w-full border-t border-[var(--color-neutral-850)] py-12 md:py-16 bg-[#0A1F1A]">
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
              Career
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight mb-8 md:mb-12 max-w-2xl text-white">
            Work <span className="text-outline">Experience</span>
          </h2>
        </motion.div>

        {/* Experience Rows with Relaxed Staggered Scroll Entrance */}
        <div className="flex flex-col gap-5 sm:gap-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 45, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 1.05,
                delay: idx * 0.2,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="flex flex-col lg:flex-row gap-6 lg:gap-12 p-6 sm:p-8 bg-[#052E26]/40 border border-white/5 hover:border-[var(--color-accent)]/50 hover:bg-[#052E26]/80 rounded-2xl transition-all duration-300 relative group cursor-default shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_35px_rgba(0,229,153,0.15)] hover:-translate-y-1 backdrop-blur-xl overflow-hidden"
            >
              {/* Left Accent Bar on Hover */}
              <div className="absolute left-0 top-6 bottom-6 w-1.5 bg-[var(--color-accent)] rounded-r-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_0_12px_var(--color-accent)] scale-y-75 group-hover:scale-y-100" />

              {/* Column 1: Company & Duration */}
              <div className="lg:w-1/3 flex flex-col">
                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4 group-hover:text-[var(--color-accent)] group-hover:translate-x-1 transition-all duration-300">
                  {exp.company}
                </h3>
                <p className="text-sm text-[var(--color-neutral-400)] mb-4 max-w-xs font-medium">
                  {exp.role}
                </p>
                <p className="text-xs font-mono text-[var(--color-neutral-500)] tracking-wider uppercase">
                  {exp.duration}
                </p>
              </div>

              {/* Column 2: Meta Attributes */}
              <div className="lg:w-1/4 flex flex-col gap-3.5">
                <div className="flex justify-between lg:grid lg:grid-cols-2 items-start text-sm">
                  <span className="text-[var(--color-neutral-500)] text-xs font-medium uppercase tracking-wider lg:pr-4">
                    Position
                  </span>
                  <div className="text-[var(--color-accent)] text-right lg:text-left text-sm font-semibold">
                    {exp.position}
                  </div>
                </div>

                <div className="flex justify-between lg:grid lg:grid-cols-2 items-start text-sm">
                  <span className="text-[var(--color-neutral-500)] text-xs font-medium uppercase tracking-wider lg:pr-4">
                    Location
                  </span>
                  <div className="text-[var(--color-accent)] text-right lg:text-left text-sm font-semibold">
                    {exp.location}
                  </div>
                </div>

                <div className="flex justify-between lg:grid lg:grid-cols-2 items-start text-sm">
                  <span className="text-[var(--color-neutral-500)] text-xs font-medium uppercase tracking-wider lg:pr-4">
                    Industry
                  </span>
                  <div className="text-[var(--color-accent)] text-right lg:text-left text-sm font-semibold">
                    {exp.industry}
                  </div>
                </div>
              </div>

              {/* Column 3: Detailed Description */}
              <div className="lg:w-5/12 flex flex-col gap-4 text-sm text-[var(--color-neutral-400)] leading-loose">
                {exp.desc.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
