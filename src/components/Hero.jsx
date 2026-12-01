import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import NeonEmeraldAura from "./NeonEmeraldAura";

const Hero = () => {
  const { personal } = portfolioData;

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="w-full min-h-[88vh] lg:min-h-[92vh] flex flex-col relative bg-[#0A1F1A] rounded-b-[2.5rem] md:rounded-b-[4rem] border-b border-[var(--color-accent)]/20 shadow-[0_25px_60px_rgba(0,0,0,0.7)] overflow-hidden select-none"
      style={{
        background:
          "radial-gradient(ellipse at 50% 48%, #052E26 0%, #0A1F1A 68%, #041411 100%)"
      }}
    >
      {/* Decorative Subtle Mint Architectural Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #00E599 1px, transparent 1px), linear-gradient(to bottom, #00E599 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />

      {/* Atmospheric Top Glow Ambient Light */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse,rgba(0,229,153,0.18)_0%,rgba(5,46,38,0.25)_50%,transparent_75%)] blur-3xl pointer-events-none z-0" />

      <div className="w-full flex-1 flex flex-col items-center justify-between relative min-h-[640px] md:min-h-[720px] lg:min-h-[780px] pt-24 md:pt-28 pb-8 md:pb-10 overflow-hidden max-w-[1920px] mx-auto z-10">
        
        {/* Top Status & Tagline */}
        <div className="text-center z-40 relative flex flex-col items-center gap-2 animate-fade-in px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#052E26]/90 border border-[var(--color-accent)]/35 backdrop-blur-md shadow-[0_0_20px_rgba(0,229,153,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent)]"></span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-emerald-200 uppercase font-semibold">
              Available for new opportunities
            </span>
          </div>

          <p className="text-emerald-200/70 text-xs sm:text-sm font-light tracking-wide text-center max-w-xl">
            {personal.subtitle}
          </p>
        </div>

        {/* Architectural Left Badge */}
        <div className="hidden xl:flex flex-col items-start gap-1 absolute top-32 left-12 z-30 pointer-events-none">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-emerald-400/80 font-semibold">
            // SPECIALIZATION
          </span>
          <span className="font-display font-bold text-xs tracking-tight text-white">
            Scalable Backend & Clean UI
          </span>
          <div className="w-8 h-[2px] bg-[var(--color-accent)]/50 mt-0.5" />
        </div>

        {/* Architectural Right Watermark */}
        <div className="hidden xl:block absolute top-32 right-12 z-30 pointer-events-none text-right">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-emerald-400/80 font-semibold block leading-tight">
            MORE THAN JUST CODE
          </span>
          <span className="font-display font-bold text-xs tracking-tight text-white uppercase">
            Real Architecture
          </span>
          <div className="w-8 h-[2px] bg-[var(--color-accent)]/50 mt-0.5 ml-auto" />
        </div>

        {/* Center Main Header Block - Giant Architectural Typography */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center my-auto py-2 text-center select-none">
          <h1 className="font-display font-black text-[13.5vw] md:text-[10.5vw] xl:text-[9.5vw] 2xl:text-[145px] leading-[0.84] tracking-tighter text-white uppercase text-center whitespace-nowrap drop-shadow-[0_15px_35px_rgba(0,0,0,0.85)]">
            MERN STACK
          </h1>
          <h1
            className="font-display font-black text-[12vw] md:text-[9.5vw] xl:text-[8.5vw] 2xl:text-[125px] leading-[0.84] tracking-tighter text-transparent whitespace-nowrap text-center uppercase drop-shadow-[0_0_30px_rgba(0,229,153,0.35)] animate-emerald-shimmer"
            style={{
              WebkitTextStroke: "1.8px #00E599"
            }}
          >
            DEVELOPER
          </h1>
        </div>

        {/* Central Portrait Cutout Image - Perfectly Centered in Middle Overlap */}
        <div className="absolute z-20 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] md:max-w-[620px] lg:max-w-[680px] h-[66vh] md:h-[74vh] lg:h-[80vh] max-h-[750px] flex items-end justify-center pointer-events-none">
          <div className="relative w-full h-full flex items-end justify-center">
            {/* Emerald Mint Neon Wave & Radiant Glow Aura (Centered behind head/shoulders) */}
            <div className="absolute top-[18%] md:top-[12%] left-1/2 -translate-x-1/2 w-full flex items-center justify-center pointer-events-none z-0">
              <NeonEmeraldAura className="scale-110 md:scale-130" />
            </div>

            {/* Mohammad Cutout Portrait */}
            <img
              src={personal.heroPortrait}
              alt={personal.name}
              className="relative z-10 w-auto h-full max-h-full object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] select-none filter contrast-105 animate-float-gentle"
            />

            {/* Seamless Bottom Fade into Deep Emerald Base - Eliminates hard cut */}
            <div className="absolute bottom-0 inset-x-0 h-32 md:h-44 bg-gradient-to-t from-[#0A1F1A] via-[#0A1F1A]/90 to-transparent z-20 pointer-events-none" />
          </div>
        </div>

        {/* Bottom Bar Info & Buttons */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between z-50 gap-4 relative mt-auto">
          {/* Location text */}
          <div className="text-emerald-200/80 text-xs md:text-sm font-light hidden md:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_10px_var(--color-accent)] animate-pulse" />
            <span>based in {personal.location}.</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 md:gap-3.5 w-full sm:w-auto">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--color-accent)] text-black px-6 md:px-7 py-2.5 md:py-3 text-xs md:text-sm font-bold rounded-xl hover:brightness-110 transition-all shadow-[0_0_25px_rgba(0,229,153,0.35)] whitespace-nowrap hover:scale-[1.03] cursor-pointer"
            >
              <span>You need a developer</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={personal.resumeUrl}
              download={personal.resumeName}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#052E26]/85 text-white px-6 md:px-7 py-2.5 md:py-3 text-xs md:text-sm font-semibold rounded-xl hover:bg-[#052E26] hover:border-[var(--color-accent)]/60 transition-all shadow-[0_4px_16px_rgba(0,0,0,0.3)] border border-[var(--color-accent)]/30 whitespace-nowrap hover:scale-[1.03] backdrop-blur-md"
            >
              <span>Download Resume</span>
              <Download size={14} />
            </a>
          </div>

          {/* Featured Tech Pills */}
          <div className="flex items-center gap-5 hidden lg:flex text-emerald-300/70">
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase hover:text-[var(--color-accent)] transition-colors cursor-default">
              React
            </div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase hover:text-[var(--color-accent)] transition-colors cursor-default">
              Node.js
            </div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase hover:text-[var(--color-accent)] transition-colors cursor-default">
              Express.js
            </div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase hover:text-[var(--color-accent)] transition-colors cursor-default">
              MySQL
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
