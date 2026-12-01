import React from "react";
import { motion } from "framer-motion";
import { Globe, Smartphone, Layout, Monitor, ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const iconMap = {
  "Web Development": Globe,
  "Mobile Application": Smartphone,
  "Web Design": Layout,
  "Desktop Application": Monitor
};

const Services = () => {
  const { services } = portfolioData;

  if (!services || services.length === 0) return null;

  return (
    <section
      id="services"
      className="w-full border-t border-[var(--color-neutral-850)] py-12 md:py-16 bg-[#0A1F1A] relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[var(--color-accent)]/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 relative z-10">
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
              Services
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight max-w-xl text-white">
              What I <span className="text-outline">Offer</span>
            </h2>
            <p className="text-[var(--color-neutral-400)] text-sm md:text-base max-w-md">
              End-to-end full stack development, responsive user interfaces, and robust backend systems engineered for speed and reliability.
            </p>
          </div>
        </motion.div>

        {/* Services Grid with Relaxed Staggered Scroll Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.title] || Globe;
            const formattedIndex = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 45, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 1.05,
                  delay: index * 0.18,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="group relative bg-[#052E26] border border-white/5 rounded-2xl p-8 lg:p-10 flex flex-col justify-between hover:border-[var(--color-accent)]/50 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_40px_rgba(0,229,153,0.2)] hover:-translate-y-2 cursor-pointer"
              >
                <div>
                  {/* Top Bar: Icon + Index */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-accent)] group-hover:scale-110 group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(0,229,153,0.15)]">
                      <Icon className="w-6 h-6 transition-colors" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-neutral-500 group-hover:text-[var(--color-accent)] transition-colors">
                      /{formattedIndex}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-[var(--color-accent)] transition-colors flex items-center gap-2">
                    {service.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-[var(--color-accent)]" />
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>

                {/* Tech Tags */}
                {service.tags && (
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1.5 rounded-md bg-white/5 text-neutral-300 border border-white/5 group-hover:border-[var(--color-accent)]/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
