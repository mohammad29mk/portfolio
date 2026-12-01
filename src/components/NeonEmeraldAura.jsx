import React from "react";

const NeonEmeraldAura = ({ className = "" }) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none flex items-center justify-center overflow-visible select-none ${className}`}
      aria-hidden="true"
    >
      {/* 1. Deep Emerald Ambient Glow Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[420px] md:w-[500px] h-[340px] sm:h-[420px] md:h-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,229,153,0.32)_0%,rgba(5,46,38,0.45)_45%,transparent_72%)] blur-2xl pointer-events-none z-0 animate-pulse-subtle" />

      {/* 2. Concentrated Core Bright Emerald Halo behind head */}
      <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] sm:w-[280px] h-[220px] sm:h-[280px] rounded-full bg-[radial-gradient(circle,rgba(0,229,153,0.45)_0%,rgba(0,229,153,0.15)_40%,transparent_75%)] blur-xl pointer-events-none z-0" />

      {/* 3. Sweeping Neon Emerald Wave Curves (Matching user reference card) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="neon-glow-mint-strong" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#00E599" floodOpacity="1" />
            <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#00E599" floodOpacity="0.8" />
            <feDropShadow dx="0" dy="0" stdDeviation="22" floodColor="#00E599" floodOpacity="0.45" />
          </filter>

          <linearGradient id="neon-wave-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E599" stopOpacity="0.15" />
            <stop offset="30%" stopColor="#00E599" stopOpacity="1" />
            <stop offset="68%" stopColor="#00E599" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#052E26" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="neon-wave-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00E599" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#00E599" stopOpacity="0.75" />
            <stop offset="90%" stopColor="#00E599" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="neon-wave-grad-3" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#00E599" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00E599" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Primary Radiant Wave: Gracefully swooping over shoulder & behind head */}
        <path
          d="M 60 210 C 110 80, 290 50, 480 140 C 560 180, 560 360, 470 450"
          stroke="url(#neon-wave-grad-1)"
          strokeWidth="3.2"
          strokeLinecap="round"
          filter="url(#neon-glow-mint-strong)"
        />

        {/* Secondary Dynamic Wave: Sweeping across waist/chest */}
        <path
          d="M 40 370 C 90 260, 220 200, 380 230 C 490 250, 550 200, 570 140"
          stroke="url(#neon-wave-grad-2)"
          strokeWidth="2.4"
          strokeLinecap="round"
          filter="url(#neon-glow-mint-strong)"
          opacity="0.88"
        />

        {/* Tertiary Subtle Accent Ribbon: Left edge glow */}
        <path
          d="M 120 480 C 70 380, 80 280, 150 220"
          stroke="url(#neon-wave-grad-3)"
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#neon-glow-mint-strong)"
          opacity="0.6"
        />
      </svg>
    </div>
  );
};

export default NeonEmeraldAura;

