import React, { useState, useRef, useEffect } from "react";
import { useMotionValue, useSpring, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const normalizeAngle = (deg) => (((deg % 360) + 540) % 360) - 180;

const Projects = ({ onOpenProject }) => {
  const { projects = [], personal } = portfolioData;
  const [rotation, setRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const wheelRef = useRef(null);

  // Fill at least 6 orbital slots so the circular showcase stays balanced
  const minSlots = 6;
  const wheelItems =
    projects.length === 0
      ? []
      : projects.length >= minSlots
      ? projects.map((project, idx) => ({
          project,
          cardImage: project.image,
          slotIndex: idx
        }))
      : Array.from({ length: minSlots }, (_, idx) => {
          const project = projects[idx % projects.length];
          const gallery = project.gallery || [];
          const cardImage =
            projects.length === 1 && gallery.length > 0
              ? gallery[idx % gallery.length]
              : project.image;
          return {
            project,
            cardImage,
            slotIndex: idx
          };
        });

  const totalItems = wheelItems.length || 1;
  const angleStep = 360 / totalItems;

  const rawAngle = useMotionValue(0);
  const smoothAngle = useSpring(rawAngle, { stiffness: 50, damping: 15 });

  useMotionValueEvent(smoothAngle, "change", (latest) => {
    setRotation(latest);
  });

  useEffect(() => {
    const updateBreakpoint = () => {
      setIsMobile(!window.matchMedia("(min-width: 1024px)").matches);
    };
    updateBreakpoint();
    window.addEventListener("resize", updateBreakpoint);
    return () => window.removeEventListener("resize", updateBreakpoint);
  }, []);

  // Mouse wheel & touch drag rotation inside the orbital area
  useEffect(() => {
    const el = wheelRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      rawAngle.set(rawAngle.get() - 0.1 * e.deltaY);
    };

    let lastY = 0;
    let lastX = 0;

    const handleTouchStart = (e) => {
      lastY = e.touches[0].clientY;
      lastX = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const dy = e.touches[0].clientY - lastY;
      const dx = e.touches[0].clientX - lastX;
      const delta = Math.abs(dx) > Math.abs(dy) ? -dx : dy;
      rawAngle.set(rawAngle.get() + 0.4 * delta);
      lastY = e.touches[0].clientY;
      lastX = e.touches[0].clientX;
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("touchstart", handleTouchStart, { passive: false });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
    };
  }, [rawAngle]);

  const targetAngle = isMobile ? 90 : 0;

  // Determine which orbital card is closest to the front focus angle
  let minDistance = Infinity;
  let activeSlotIdx = 0;
  wheelItems.forEach((_, idx) => {
    const dist = Math.abs(normalizeAngle(idx * angleStep + rotation - targetAngle));
    if (dist < minDistance) {
      minDistance = dist;
      activeSlotIdx = idx;
    }
  });

  const activeItem = wheelItems[activeSlotIdx];
  const activeProject = activeItem?.project;

  const focusSlot = (idx) => {
    const current = rawAngle.get();
    const diff = normalizeAngle(idx * angleStep + current - targetAngle);
    rawAngle.set(current - diff);
  };

  const stepWheel = (direction) => {
    const nextIdx = (activeSlotIdx + direction + totalItems) % totalItems;
    focusSlot(nextIdx);
  };

  return (
    <section
      id="projects"
      className="w-full relative bg-[var(--color-background)] border-t border-[var(--color-neutral-850)] overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] bg-[var(--color-accent)]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto flex flex-col py-20 md:py-28 px-6 md:px-12 lg:px-20 relative z-10">
        {/* Section Eyebrow */}
        <div className="flex items-center gap-4 mb-6 relative z-50">
          <div className="accent-line" />
          <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
            Projects
          </span>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:mb-12 mb-0 relative z-50">
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight max-w-xl text-white">
            Featured <span className="text-outline">Work</span>
          </h2>

          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-semibold transition-all duration-300 cursor-pointer border border-white/15 text-white/85 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 rounded-xl px-4 py-2.5 text-xs gap-1.5 self-start md:self-auto"
          >
            <Github className="w-3.5 h-3.5" />
            <span>View All on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {activeProject ? (
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-20 relative min-h-[520px] lg:min-h-[720px] mt-10 lg:mt-20">
            {/* Left: Circular Orbital Wheel */}
            <div
              ref={wheelRef}
              data-lenis-prevent="true"
              className="w-full lg:w-[45%] relative h-[280px] lg:h-[620px] cursor-ns-resize overflow-visible shrink-0 [--card-radius:140px] [--push:0] lg:[--card-radius:250px] lg:[--push:1.5]"
            >
              <div className="absolute inset-0 z-10 [clip-path:polygon(-100%_0,200%_0,200%_200%,-100%_200%)] lg:[clip-path:none]">
                {/* Orbital Ring Track */}
                <div className="absolute rounded-full pointer-events-none w-[340px] h-[340px] top-0 left-1/2 -translate-x-1/2 -mt-[170px] lg:w-[500px] lg:h-[500px] lg:top-1/2 lg:left-0 lg:translate-x-0 lg:-translate-y-1/2 lg:mt-0 lg:-ml-[250px]">
                  <div className="w-full h-full rounded-full border border-[var(--color-accent)]/20" />
                </div>

                {/* Rotating Orbital Cards */}
                <div
                  className="absolute rounded-full pointer-events-none transition-transform duration-300 ease-out flex items-center justify-center w-[340px] h-[340px] top-0 left-1/2 -translate-x-1/2 -mt-[170px] lg:w-[500px] lg:h-[500px] lg:top-1/2 lg:left-0 lg:translate-x-0 lg:-translate-y-1/2 lg:mt-0 lg:-ml-[250px]"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  {wheelItems.map((item, idx) => {
                    const cardAngle = idx * angleStep;
                    const offsetFromFocus = normalizeAngle(
                      cardAngle + rotation - targetAngle
                    );
                    const isActive = Math.abs(offsetFromFocus) < angleStep / 2;
                    const zOrder = isActive
                      ? 50
                      : 30 -
                        Math.min(
                          Math.abs(activeSlotIdx - idx),
                          totalItems - Math.abs(activeSlotIdx - idx)
                        );

                    return (
                      <div
                        key={`${item.project.id}-${idx}`}
                        className="absolute top-1/2 left-1/2 transition-all duration-500 ease-out pointer-events-auto"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${cardAngle}deg) translateX(calc(var(--card-radius) + ${Math.abs(
                            offsetFromFocus
                          )}px * var(--push))) rotate(${
                            -cardAngle - rotation + 0.6 * offsetFromFocus
                          }deg)`,
                          zIndex: zOrder
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            isActive ? onOpenProject?.(item.project) : focusSlot(idx)
                          }
                          className={`relative block w-[140px] sm:w-[190px] lg:w-[320px] transition-all duration-500 rounded-2xl overflow-hidden cursor-pointer shadow-2xl text-left ${
                            isActive
                              ? "scale-110 border-2 border-[var(--color-accent)] opacity-100 shadow-[0_0_30px_rgba(0,229,153,0.28)]"
                              : "scale-90 border border-white/10 opacity-90 hover:scale-95"
                          }`}
                          style={{ aspectRatio: "16/10" }}
                        >
                          <img
                            src={item.cardImage}
                            alt={item.project.title}
                            className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
                              isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                          <h4 className="absolute bottom-2.5 left-3 right-3 text-white font-bold text-xs sm:text-sm leading-tight truncate">
                            {item.project.title}
                          </h4>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Active Project Details */}
            <div className="w-full flex-1 flex flex-col justify-center pb-12 lg:pb-20 min-w-0">
              <div key={`${activeProject.id}-${activeSlotIdx}`} className="flex flex-col">
                {/* App Type Pills */}
                {activeProject.appTypes && activeProject.appTypes.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 mb-7">
                    {activeProject.appTypes.map((type) => (
                      <span
                        key={type}
                        className="text-xs font-bold px-4 py-1.5 rounded-full bg-white text-black shadow-sm tracking-wide"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                )}

                {/* Industry & Location */}
                <div className="flex items-center gap-3 text-sm text-neutral-400 mb-4 font-mono tracking-tight">
                  <span>{activeProject.industry || "Technology"}</span>
                  <span className="w-1 h-1 rounded-full bg-neutral-600" />
                  <span>{activeProject.location || "Gujarat, India"}</span>
                </div>

                {/* Title & Category */}
                <h3 className="font-display font-bold text-3xl lg:text-5xl text-white mb-4 lg:mb-6 leading-tight tracking-tight">
                  {activeProject.title}
                  <span className="block mt-1 text-neutral-400 font-medium text-xl lg:text-4xl">
                    {activeProject.category}
                  </span>
                </h3>

                {/* Description */}
                <p className="text-neutral-300 text-sm md:text-base lg:text-lg leading-relaxed mb-6 lg:mb-8 max-w-xl">
                  {activeProject.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {activeProject.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1.5 bg-[#052E26]/80 text-emerald-200/90 border border-[var(--color-accent)]/20 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions + Wheel Controls */}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenProject?.(activeProject)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-black font-bold text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,229,153,0.3)] hover:scale-[1.02] cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {activeProject.liveUrl && activeProject.liveUrl !== "#" && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {/* Quick Prev / Next Orbital Controls */}
                  <div className="flex items-center gap-2 ml-auto sm:ml-2">
                    <button
                      type="button"
                      onClick={() => stepWheel(-1)}
                      className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all cursor-pointer"
                      aria-label="Previous showcase slide"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepWheel(1)}
                      className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all cursor-pointer"
                      aria-label="Next showcase slide"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-[900px] mx-auto px-6 py-12 relative z-10">
            <div className="p-8 sm:p-12 rounded-3xl bg-[#052E26]/60 border border-white/10 backdrop-blur-xl text-center flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <Sparkles className="w-8 h-8 text-[var(--color-accent)] mb-4" />
              <h3 className="font-display font-bold text-2xl sm:text-4xl text-white mb-3">
                Projects Coming Soon
              </h3>
              <p className="text-gray-300 text-sm sm:text-base max-w-lg mb-6 font-light">
                Featured production projects will be showcased here shortly.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
