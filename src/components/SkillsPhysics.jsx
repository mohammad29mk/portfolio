import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Matter from "matter-js";
import {
  RotateCcw,
  Sparkles,
  Zap,
  LayoutGrid,
  Layers,
  Cpu,
  Database,
  Terminal,
  Code2,
  SlidersHorizontal,
  Hand
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

// Categorize skills for filter pills & grid view
const SKILL_CATEGORIES = {
  frontend: ["react", "nextjs", "javascript", "tailwindcss", "html5", "css3"],
  backend: ["nodejs", "express", "jwt", "prisma"],
  database: ["mysql", "mongodb", "postgresql"],
  tools: ["git", "github", "postman", "vscode", "vite", "razorpay"]
};

const getCategoryForSkill = (skillId) => {
  for (const [cat, ids] of Object.entries(SKILL_CATEGORIES)) {
    if (ids.includes(skillId)) return cat;
  }
  return "tools";
};

const SkillsPhysics = () => {
  const containerRef = useRef(null);
  const elementsRef = useRef([]);
  const engineRef = useRef(null);
  const bodiesRef = useRef([]);
  
  const [viewMode, setViewMode] = useState("sandbox"); // "sandbox" | "grid"
  const [activeCategory, setActiveCategory] = useState("all");
  const [isZeroG, setIsZeroG] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const { skills } = portfolioData;

  // Group skills by category for Grid View
  const categorizedSkills = useMemo(() => {
    return [
      {
        id: "frontend",
        title: "Frontend Architecture",
        desc: "Modern responsive UIs, component systems and dynamic client apps",
        icon: <Code2 className="w-5 h-5 transition-colors" />,
        items: skills.filter((s) => SKILL_CATEGORIES.frontend.includes(s.id))
      },
      {
        id: "backend",
        title: "Backend Engineering",
        desc: "Scalable REST APIs, authentication and server-side business logic",
        icon: <Cpu className="w-5 h-5 transition-colors" />,
        items: skills.filter((s) => SKILL_CATEGORIES.backend.includes(s.id))
      },
      {
        id: "database",
        title: "Databases & Storage",
        desc: "Relational and NoSQL database modeling, querying and ORMs",
        icon: <Database className="w-5 h-5 transition-colors" />,
        items: skills.filter((s) => SKILL_CATEGORIES.database.includes(s.id))
      },
      {
        id: "tools",
        title: "Dev Tools & Ecosystem",
        desc: "Version control, API testing, tooling, packaging and payments",
        icon: <Terminal className="w-5 h-5 transition-colors" />,
        items: skills.filter((s) => SKILL_CATEGORIES.tools.includes(s.id))
      }
    ];
  }, [skills]);

  // Initialize Matter.js Physics Engine when in sandbox mode
  useEffect(() => {
    if (viewMode !== "sandbox") return;

    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 560;

    const { Engine, World, Bodies, Mouse, MouseConstraint, Body } = Matter;

    // Create engine
    const engine = Engine.create({
      gravity: { x: 0, y: isZeroG ? 0 : 0.9, scale: 0.001 }
    });
    engineRef.current = engine;
    const world = engine.world;

    // Create boundary walls
    const wallOptions = { isStatic: true, restitution: 0.85, friction: 0.1 };
    const wallThickness = 120;

    const ground = Bodies.rectangle(width / 2, height + wallThickness / 2 - 4, width * 2, wallThickness, wallOptions);
    const ceiling = Bodies.rectangle(width / 2, -wallThickness / 2, width * 2, wallThickness, wallOptions);
    const leftWall = Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions);
    const rightWall = Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions);

    World.add(world, [ground, ceiling, leftWall, rightWall]);

    // Create circular physics bodies for each skill item
    const bodies = [];
    skills.forEach((skill, index) => {
      const scaleFactor = width < 768 ? 0.65 : 0.82;
      const radius = ((skill.size || 90) / 2) * scaleFactor;
      
      const initialX = Math.min(
        Math.max(radius + 20, (width / (skills.length + 1)) * (index + 1) + (Math.random() * 40 - 20)),
        width - radius - 20
      );
      const initialY = 60 + Math.random() * (height / 2.2);

      const body = Bodies.circle(initialX, initialY, radius, {
        restitution: 0.82,
        friction: 0.05,
        frictionAir: isZeroG ? 0.025 : 0.015,
        density: 0.002
      });

      Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 5,
        y: (Math.random() - 0.5) * 4
      });

      body.skillId = skill.id;
      body.radius = radius;
      bodies.push(body);
    });

    bodiesRef.current = bodies;
    World.add(world, bodies);

    // Mouse constraint for dragging & tossing
    const mouse = Mouse.create(container);
    mouse.element.removeEventListener("wheel", mouse.mousewheel);
    
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.25,
        render: { visible: false }
      }
    });

    World.add(world, mouseConstraint);

    // Sync DOM positions with Matter bodies
    let animationFrameId;
    const updateDOM = () => {
      bodies.forEach((body, idx) => {
        const domEl = elementsRef.current[idx];
        if (domEl) {
          const x = body.position.x - body.radius;
          const y = body.position.y - body.radius;
          const angle = body.angle;
          domEl.style.transform = `translate3d(${x}px, ${y}px, 0px) rotate(${angle}rad)`;
        }
      });
      Engine.update(engine, 1000 / 60);
      animationFrameId = requestAnimationFrame(updateDOM);
    };

    animationFrameId = requestAnimationFrame(updateDOM);
    setIsLoaded(true);

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight || 560;

      Body.setPosition(ground, { x: newWidth / 2, y: newHeight + wallThickness / 2 - 4 });
      Body.setPosition(ceiling, { x: newWidth / 2, y: -wallThickness / 2 });
      Body.setPosition(leftWall, { x: -wallThickness / 2, y: newHeight / 2 });
      Body.setPosition(rightWall, { x: newWidth + wallThickness / 2, y: newHeight / 2 });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      World.clear(world, false);
      Engine.clear(engine);
    };
  }, [viewMode, isZeroG, skills]);

  // Action: Re-drop all items from top
  const handleReset = () => {
    if (!containerRef.current || !bodiesRef.current.length) return;
    const width = containerRef.current.clientWidth;

    bodiesRef.current.forEach((body, index) => {
      const targetX = Math.min(
        Math.max(body.radius + 20, (width / (bodiesRef.current.length + 1)) * (index + 1) + (Math.random() * 40 - 20)),
        width - body.radius - 20
      );
      Matter.Body.setPosition(body, {
        x: targetX,
        y: -40 - index * 25
      });
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 4,
        y: Math.random() * 3 + 2
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.15);
    });
  };

  // Action: Blast / Scatter impulse from center
  const handleBlast = () => {
    if (!containerRef.current || !bodiesRef.current.length) return;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 560;
    const centerX = width / 2;
    const centerY = height / 2;

    bodiesRef.current.forEach((body) => {
      const dx = body.position.x - centerX;
      const dy = body.position.y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy) || 1;
      const forceMagnitude = 0.08 + Math.random() * 0.08;

      Matter.Body.applyForce(body, body.position, {
        x: (dx / distance) * forceMagnitude,
        y: (dy / distance) * forceMagnitude - 0.04
      });
    });
  };

  // Action: Toggle Zero-Gravity
  const handleToggleZeroG = () => {
    setIsZeroG((prev) => {
      const next = !prev;
      if (engineRef.current) {
        engineRef.current.gravity.y = next ? 0 : 0.9;
        if (next) {
          // Add gentle float impulses when turning on Zero-G
          bodiesRef.current.forEach((body) => {
            Matter.Body.setVelocity(body, {
              x: (Math.random() - 0.5) * 3,
              y: (Math.random() - 0.5) * 3
            });
          });
        }
      }
      return next;
    });
  };

  // Filter skills in Physics Sandbox
  const handleCategoryFilter = (catKey) => {
    setActiveCategory(catKey);
    if (catKey !== "all" && bodiesRef.current.length) {
      // Pop matching skills with an upward hop
      bodiesRef.current.forEach((body) => {
        const skillCat = getCategoryForSkill(body.skillId);
        if (skillCat === catKey) {
          Matter.Body.setVelocity(body, {
            x: (Math.random() - 0.5) * 4,
            y: -8 - Math.random() * 4
          });
        }
      });
    }
  };

  return (
    <section id="skills" className="w-full border-t border-[var(--color-neutral-850)] py-12 md:py-16 bg-[#0A1F1A] relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[var(--color-accent)]/5 blur-[140px] pointer-events-none rounded-full" />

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
              Tech Stack
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 md:mb-10">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight max-w-xl text-white">
                Tools & Technologies <span className="text-outline">I Work With</span>
              </h2>
              <p className="text-[var(--color-neutral-400)] text-sm md:text-base max-w-xl mt-2 font-light">
                Specialized in full stack MERN architecture, responsive UI engineering, robust APIs, and modern development workflows.
              </p>
            </div>

            {/* Mode Switcher: Interactive Sandbox vs Structured Grid */}
            <div className="inline-flex items-center p-1.5 rounded-2xl bg-[#052E26]/80 border border-white/10 backdrop-blur-xl shadow-lg self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setViewMode("sandbox")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  viewMode === "sandbox"
                    ? "bg-[var(--color-accent)] text-black shadow-[0_0_20px_rgba(0,229,153,0.35)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Hand className="w-4 h-4" />
                <span>Physics Sandbox</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[var(--color-accent)] text-black shadow-[0_0_20px_rgba(0,229,153,0.35)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Categorized Grid</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* View 1: Interactive Physics Sandbox */}
        {viewMode === "sandbox" && (
          <motion.div
            key="sandbox-view"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {/* Top Interactive Toolbar: Category Filters + Sandbox Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#052E26]/60 border border-white/5 backdrop-blur-md">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { key: "all", label: "All Skills" },
                  { key: "frontend", label: "Frontend" },
                  { key: "backend", label: "Backend" },
                  { key: "database", label: "Database" },
                  { key: "tools", label: "Dev Tools" }
                ].map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => handleCategoryFilter(cat.key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[var(--color-accent)]/20 text-[var(--color-accent)] border border-[var(--color-accent)]/50 shadow-[0_0_12px_rgba(0,229,153,0.2)] font-semibold"
                          : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons: Zero-G, Blast, Reset */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleZeroG}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-300 cursor-pointer ${
                    isZeroG
                      ? "bg-[var(--color-accent)] text-black border-[var(--color-accent)] shadow-[0_0_15px_rgba(0,229,153,0.4)]"
                      : "bg-white/5 text-gray-300 border-white/10 hover:border-[var(--color-accent)]/40 hover:text-white"
                  }`}
                  title="Toggle weightless zero-gravity"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isZeroG ? "Gravity OFF" : "Zero-G"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleBlast}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 text-gray-300 border border-white/10 hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all cursor-pointer"
                  title="Explosive scatter impulse"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Blast</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 text-gray-300 border border-white/10 hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all cursor-pointer"
                  title="Re-drop all icons from top"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Re-drop</span>
                </button>
              </div>
            </div>

            {/* Physics Canvas Sandbox Box */}
            <div
              ref={containerRef}
              className="relative w-full overflow-hidden bg-gradient-to-b from-[#052E26]/70 via-[#0A1F1A] to-[#041411] border border-white/10 rounded-3xl cursor-grab active:cursor-grabbing shadow-[inset_0_2px_20px_rgba(0,0,0,0.6)] select-none h-[480px] md:h-[580px] touch-none"
            >
              {/* Subtle architectural grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #00E599 1px, transparent 1px), linear-gradient(to bottom, #00E599 1px, transparent 1px)",
                  backgroundSize: "40px 40px"
                }}
              />

              {/* Ambient center spotlight glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[var(--color-accent)]/8 rounded-full blur-[110px] pointer-events-none" />

              {/* Floating Skill Icons connected to physics bodies */}
              {skills.map((skill, index) => {
                const size = skill.size || 90;
                const skillCat = getCategoryForSkill(skill.id);
                const isCatMatched = activeCategory === "all" || activeCategory === skillCat;
                const isHovered = hoveredSkill === skill.id;

                return (
                  <div
                    key={skill.id}
                    ref={(el) => (elementsRef.current[index] = el)}
                    id={`skill-icon-${index}`}
                    onMouseEnter={() => setHoveredSkill(skill.id)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="absolute top-0 left-0 flex flex-col items-center justify-center select-none z-10 will-change-transform"
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      opacity: isLoaded ? (isCatMatched ? 1 : 0.35) : 0,
                      transition: "opacity 0.4s ease"
                    }}
                  >
                    {/* Floating Pill Name on Hover */}
                    {isHovered && (
                      <div
                        className="absolute -top-7 px-2.5 py-0.5 rounded-lg bg-black/90 border text-[11px] font-mono font-bold whitespace-nowrap shadow-lg pointer-events-none z-30 animate-fade-in"
                        style={{
                          borderColor: skill.color || "var(--color-accent)",
                          color: skill.color || "var(--color-accent)"
                        }}
                      >
                        {skill.name}
                      </div>
                    )}

                    {/* Skill Icon Card */}
                    <div
                      className={`w-full h-full rounded-2xl bg-white/[0.05] border backdrop-blur-md p-3.5 flex flex-col items-center justify-center shadow-lg transition-all duration-300 pointer-events-none ${
                        isHovered
                          ? "scale-115 shadow-[0_0_25px_rgba(0,229,153,0.35)]"
                          : isCatMatched && activeCategory !== "all"
                          ? "border-[var(--color-accent)]/60 shadow-[0_0_15px_rgba(0,229,153,0.25)]"
                          : "border-white/10"
                      }`}
                      style={{
                        borderColor: isHovered ? (skill.color || "var(--color-accent)") : undefined,
                        boxShadow: isHovered
                          ? `0 0 25px ${skill.color ? `${skill.color}55` : "rgba(0,229,153,0.35)"}`
                          : "0 8px 25px rgba(0,0,0,0.4)"
                      }}
                    >
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-[65%] h-[65%] object-contain pointer-events-none select-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]"
                        draggable="false"
                      />
                      <span className="text-[10px] font-mono text-gray-300 font-medium truncate max-w-full mt-1 opacity-80">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Bottom Interactive Prompt */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-[11px] font-mono text-gray-400 pointer-events-none flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-ping" />
                <span>Drag & toss icons • Zero-G floats weightlessly</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* View 2: Structured Categorized Grid */}
        {viewMode === "grid" && (
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {categorizedSkills.map((category, catIdx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: catIdx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-8 rounded-3xl bg-[#052E26]/60 border border-white/5 hover:border-[var(--color-accent)]/40 hover:bg-[#052E26]/80 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_40px_rgba(0,229,153,0.15)] flex flex-col justify-between group backdrop-blur-xl"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-accent)] group-hover:scale-110 group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all duration-300 shadow-sm">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-[var(--color-accent)] transition-colors">
                        {category.title}
                      </h3>
                      <span className="text-[11px] font-mono text-[var(--color-accent)] uppercase tracking-wider font-semibold">
                        {category.items.length} Technologies
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {category.desc}
                  </p>

                  {/* Skill Items Pill Badges */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {category.items.map((skill) => (
                      <div
                        key={skill.id}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/5 hover:border-[var(--color-accent)]/50 hover:bg-white/[0.08] transition-all duration-300 group/item cursor-default hover:-translate-y-0.5 shadow-sm"
                      >
                        <div className="w-7 h-7 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center p-1.5 shrink-0 group-hover/item:scale-110 transition-transform">
                          <img
                            src={skill.icon}
                            alt={skill.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-medium text-white truncate block group-hover/item:text-[var(--color-accent)] transition-colors">
                            {skill.name}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400 font-mono">
                  <span>Production Ready</span>
                  <span className="text-[var(--color-accent)] font-semibold">100% Tested</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default SkillsPhysics;
