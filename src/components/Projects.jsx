import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, Eye, Globe, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import ProjectModal from "./ProjectModal";

const Projects = () => {
  const { projects, personal } = portfolioData;
  const [modalProject, setModalProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const scrollRef = useRef(null);

  // Update progress bar and active indicator on scroll
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
    setScrollProgress(progress);

    // Calculate approximate active card index
    const cardWidth = 420; // base approx
    const idx = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), projects.length - 1));
  };

  // Smooth scroll left and right
  const scrollPrev = () => {
    if (!scrollRef.current) return;
    const scrollAmount = window.innerWidth < 640 ? 320 : 480;
    scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  const scrollNext = () => {
    if (!scrollRef.current) return;
    const scrollAmount = window.innerWidth < 640 ? 320 : 480;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  // Jump to specific project index
  const scrollToProject = (index) => {
    if (!scrollRef.current) return;
    const cards = scrollRef.current.children;
    if (cards[index]) {
      cards[index].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  // Mouse Drag to Scroll handlers for desktop
  const handleMouseDown = (e) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeftState(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.6;
    scrollRef.current.scrollLeft = scrollLeftState - walk;
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="projects"
      className="w-full relative bg-[var(--color-background)] border-t border-[var(--color-neutral-850)] py-12 md:py-16 overflow-hidden"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[var(--color-accent)]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        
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
              Projects
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight text-white mb-3">
                Featured <span className="text-outline">Work</span>
              </h2>
              <p className="text-[var(--color-neutral-400)] text-sm md:text-base max-w-xl">
                Swipe or use controls to explore production-ready MERN stack web applications and platforms.
              </p>
            </div>

            {/* Navigation Controls: Arrows + GitHub */}
            <div className="flex items-center gap-3">
              {projects.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={scrollPrev}
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all cursor-pointer shadow-md"
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={scrollNext}
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all cursor-pointer shadow-md"
                    aria-label="Next project"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}

              <a
                className="inline-flex items-center justify-center font-semibold transition-all duration-300 cursor-pointer border border-white/10 text-white/80 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 rounded-xl px-4 py-2.5 text-xs gap-1.5 shadow-md"
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Horizontal Continuous Projects Scroller OR Placeholder when empty */}
      {projects && projects.length > 0 ? (
        <>
          <div className="w-full relative">
            <div
              ref={scrollRef}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              className={`flex gap-6 md:gap-8 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory px-6 md:px-12 lg:px-20 pb-4 select-none ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{
                WebkitOverflowScrolling: "touch"
              }}
            >
              {projects.map((proj, idx) => {
                const displayUrl =
                  proj.liveUrl && proj.liveUrl !== "#"
                    ? proj.liveUrl.replace("https://", "").replace(/\/$/, "")
                    : `${proj.id}.dev`;

                return (
                  <div
                    key={proj.id}
                    className="w-[85vw] sm:w-[420px] md:w-[480px] lg:w-[520px] shrink-0 snap-start flex flex-col justify-between bg-[#052E26]/80 border border-white/10 hover:border-[var(--color-accent)]/50 rounded-3xl overflow-hidden backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_45px_rgba(0,229,153,0.15)] group"
                  >
                    {/* Top: Browser Mockup Frame & Image */}
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0A1F1A] border-b border-white/10">
                      
                      {/* Browser Bar */}
                      <div className="absolute top-0 inset-x-0 h-9 bg-[#041411]/90 backdrop-blur-md border-b border-white/10 px-3.5 flex items-center justify-between z-20">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                        </div>

                        <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/5 text-[10px] font-mono text-emerald-300/80 truncate max-w-[180px]">
                          <Globe className="w-2.5 h-2.5 text-[var(--color-accent)] shrink-0" />
                          <span className="truncate">{displayUrl}</span>
                        </div>

                        <span className="text-[10px] font-mono font-bold text-[var(--color-accent)]">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Screenshot Image */}
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top pt-9 transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Gradient bottom overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#052E26] via-transparent to-transparent opacity-60 pointer-events-none" />

                      {/* Hover Quick Action Overlay */}
                      <div className="absolute inset-0 pt-9 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-30">
                        <button
                          onClick={() => setModalProject(proj)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--color-accent)] text-black font-bold text-xs shadow-lg hover:scale-105 transition-transform cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Case Study</span>
                        </button>

                        {proj.liveUrl && proj.liveUrl !== "#" && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-black/90 border border-white/20 text-white font-semibold text-xs hover:bg-black transition-colors cursor-pointer"
                          >
                            <span>Live Site</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Bottom: Card Body Content */}
                    <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                      
                      {/* Category & Badges */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20">
                            {proj.category}
                          </span>

                          <div className="flex items-center gap-1 text-[11px] text-gray-400 font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                            <span>Production</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2 leading-tight group-hover:text-[var(--color-accent)] transition-colors">
                          {proj.title}
                        </h3>

                        {/* SubTitle */}
                        <p className="text-xs font-mono text-emerald-300/70 mb-3 truncate">
                          {proj.subTitle}
                        </p>

                        {/* Description */}
                        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-light line-clamp-3">
                          {proj.description}
                        </p>

                        {/* Tech Stack Badges */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {proj.tags.slice(0, 4).map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#0A1F1A] border border-[var(--color-accent)]/15 text-emerald-300/80"
                            >
                              {tech}
                            </span>
                          ))}
                          {proj.tags.length > 4 && (
                            <span className="text-[11px] font-mono px-2 py-1 rounded-md bg-white/5 text-gray-400">
                              +{proj.tags.length - 4}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-auto">
                        {proj.liveUrl && proj.liveUrl !== "#" && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center font-bold transition-all duration-300 cursor-pointer bg-[var(--color-accent)] text-black hover:brightness-110 rounded-xl py-2.5 text-xs sm:text-sm gap-1.5 shadow-[0_0_15px_rgba(0,229,153,0.25)] hover:scale-[1.02]"
                          >
                            <span>Live Preview</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        <button
                          onClick={() => setModalProject(proj)}
                          className="flex-1 inline-flex items-center justify-center font-semibold transition-all duration-300 cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl py-2.5 text-xs sm:text-sm gap-1.5 hover:border-[var(--color-accent)]/40 transition-colors"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Track Controls & Progress Indicators */}
          <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Scroll Progress Bar */}
            <div className="w-full sm:w-64 h-1.5 bg-white/10 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-300 shadow-[0_0_8px_var(--color-accent)]"
                style={{ width: `${Math.max(scrollProgress, 25)}%` }}
              />
            </div>

            {/* Project Selector Dot Pills */}
            <div className="flex items-center gap-2">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => scrollToProject(idx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer flex items-center justify-center text-[10px] font-mono ${
                    activeIndex === idx
                      ? "w-8 h-6 bg-[var(--color-accent)] text-black font-bold shadow-[0_0_10px_rgba(0,229,153,0.4)]"
                      : "w-6 h-6 bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20"
                  }`}
                  aria-label={`Scroll to project ${idx + 1}`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            {/* Swipe hint */}
            <div className="text-[11px] font-mono text-gray-500 hidden sm:flex items-center gap-1.5">
              <span>← Drag or swipe cards →</span>
            </div>

          </div>
        </>
      ) : (
        <div className="w-full max-w-[900px] mx-auto px-6 py-8 relative z-10">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#052E26]/60 border border-white/10 backdrop-blur-xl text-center flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/50 to-transparent pointer-events-none" />

            <div className="w-16 h-16 rounded-2xl bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 flex items-center justify-center text-[var(--color-accent)] mb-6 shadow-[0_0_25px_rgba(0,229,153,0.25)] animate-pulse">
              <Sparkles className="w-8 h-8" />
            </div>

            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-2">
              Featured Work
            </span>

            <h3 className="font-display font-bold text-2xl sm:text-4xl text-white mb-3">
              Projects Being Added
            </h3>

            <p className="text-gray-300 text-sm sm:text-base max-w-lg mb-8 font-light leading-relaxed">
              Mohammad ke real production projects jald hi yahan live preview, demo link aur complete case study ke saath update honge!
            </p>

            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[var(--color-accent)] text-black font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-[0_0_25px_rgba(0,229,153,0.35)] transition-all hover:scale-105"
            >
              <Github className="w-4 h-4" />
              <span>Explore GitHub Repositories</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {/* Case Study Modal */}
      {modalProject && (
        <ProjectModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;