import React, { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import NeonEmeraldAura from "./NeonEmeraldAura";

const Preloader = ({ onFinish }) => {
  const [animating, setAnimating] = useState(true);
  const [fadeState, setFadeState] = useState("entering");
  const { personal } = portfolioData;

  useEffect(() => {
    // Stage 1: Reveal letters
    const timer1 = setTimeout(() => {
      setFadeState("visible");
    }, 150);

    // Stage 2: Slide up / exit
    const timer2 = setTimeout(() => {
      setFadeState("exiting");
    }, 1800);

    // Stage 3: Finish and unmount
    const timer3 = setTimeout(() => {
      setAnimating(false);
      if (onFinish) onFinish();
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onFinish]);

  if (!animating) return null;

  const letters = "PORTFOLIO".split("");

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0A1F1A] flex items-center justify-center overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        fadeState === "exiting"
          ? "-translate-y-full opacity-90"
          : "translate-y-0 opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at 50% 52%, #052E26 0%, #0A1F1A 68%, #041411 100%)"
      }}
    >
      <div className="w-full flex flex-col items-center justify-center relative min-h-screen">
        {/* Top Left Label */}
        <div className="absolute top-12 left-6 md:left-12 z-40 text-[var(--color-accent)] text-xs md:text-sm tracking-[0.25em] hidden md:flex items-center gap-2 uppercase font-mono font-semibold">
          <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_8px_var(--color-accent)] animate-pulse" />
          <span>{personal.roleBadge}</span>
        </div>

        {/* Top Right Arrow */}
        <div className="absolute top-12 right-6 md:right-12 z-40 text-emerald-300/60 hidden md:block">
          <svg
            width="40"
            height="15"
            viewBox="0 0 40 15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="0" y1="7.5" x2="38" y2="7.5" />
            <polyline points="32 1.5 38 7.5 32 13.5" />
          </svg>
        </div>

        {/* Center Giant Watermark Letters */}
        <h1 className="absolute z-10 font-display font-black text-[22vw] md:text-[20vw] leading-none tracking-tighter text-white select-none whitespace-nowrap text-center opacity-95 drop-shadow-[0_0_40px_rgba(0,229,153,0.22)]">
          {letters.map((char, index) => (
            <span
              key={index}
              className="inline-block transition-all duration-700 ease-out"
              style={{
                opacity: fadeState !== "entering" ? 1 : 0,
                transform:
                  fadeState !== "entering" ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${index * 60}ms`
              }}
            >
              {char}
            </span>
          ))}
        </h1>

        {/* Center Portrait with Emerald Neon Wave Aura */}
        <div
          className="absolute z-20 bottom-0 left-1/2 w-full max-w-[500px] md:max-w-[620px] lg:max-w-[680px] h-[68vh] md:h-[80vh] flex items-end justify-center pointer-events-none transition-all duration-1000 ease-out"
          style={{
            transform:
              fadeState !== "entering"
                ? "translateX(-50%) translateY(0)"
                : "translateX(-50%) translateY(60px)",
            opacity: fadeState !== "entering" ? 1 : 0,
            transitionDelay: "200ms"
          }}
        >
          <div className="relative w-full h-full flex items-end justify-center">
            {/* Glowing Neon Waves & Radiant Backlight Aura */}
            <div className="absolute top-[18%] md:top-[12%] left-1/2 -translate-x-1/2 w-full flex items-center justify-center pointer-events-none z-0">
              <NeonEmeraldAura className="scale-115 md:scale-130" />
            </div>

            {/* Mohammad Portrait */}
            <img
              src={personal.preloaderPortrait}
              alt={personal.name}
              className="relative z-10 w-auto h-full max-h-full object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] select-none filter contrast-105"
            />

            {/* Smooth bottom fade into deep emerald floor */}
            <div className="absolute bottom-0 inset-x-0 h-28 md:h-40 bg-gradient-to-t from-[#0A1F1A] via-[#0A1F1A]/85 to-transparent z-20 pointer-events-none" />
          </div>
        </div>

        {/* Bottom Details */}
        <div className="absolute bottom-10 left-6 md:left-12 z-40 text-emerald-200/70 text-sm tracking-wide hidden md:block font-medium">
          {personal.name}
        </div>
        <div className="absolute bottom-10 right-6 md:right-12 z-40 text-emerald-200/70 text-sm tracking-wide hidden md:block font-medium">
          {personal.email}
        </div>
      </div>
    </div>
  );
};

export default Preloader;
