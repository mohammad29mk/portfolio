import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ExternalLink, Code2, X, ChevronLeft, ChevronRight } from "lucide-react";

const ProjectCaseStudy = ({
  project,
  nextProject,
  hasMultipleProjects,
  onBack,
  onSelectProject
}) => {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.07]);

  const gallery = project?.gallery || [];

  const nextSlide = useCallback(() => {
    if (gallery.length === 0) return;
    setLightboxIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  }, [gallery.length]);

  const prevSlide = useCallback(() => {
    if (gallery.length === 0) return;
    setLightboxIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  }, [gallery.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    if (lightboxIdx !== null) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [lightboxIdx, nextSlide, prevSlide]);

  if (!project) return null;

  const titleWords = project.title.split(" ");
  const lastWord = titleWords.length > 1 ? titleWords.pop() : "";
  const leadingTitle = titleWords.join(" ");

  const aboutWords = (
    project.fullDescription ||
    project.description ||
    "This project represents a comprehensive solution designed with clean architecture and modern user-centric design."
  ).split(" ");

  const wordVariants = {
    hidden: { opacity: 0.15, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const techList = project.techStack || project.tags || [];
  const masonryColsClass =
    gallery.length <= 2
      ? "columns-1 sm:columns-2"
      : gallery.length === 3
      ? "columns-1 sm:columns-2 lg:columns-3"
      : "columns-1 sm:columns-2 md:columns-3 lg:columns-4";

  return (
    <main className="min-h-screen bg-[var(--color-background)] text-white selection:bg-[var(--color-accent)] selection:text-black overflow-x-hidden">
      {/* Floating Back Button */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="fixed top-24 left-6 md:top-28 md:left-10 z-40"
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Projects"
          className="w-12 h-12 rounded-full bg-[#052E26]/80 border border-[var(--color-accent)]/25 backdrop-blur-md flex items-center justify-center text-white/85 hover:text-black hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all duration-300 group shadow-lg cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>
      </motion.div>

      {/* Hero Showcase Banner */}
      <section className="relative w-full px-6 pt-28 pb-16 md:pt-32 md:pb-24 flex flex-col items-center justify-center">
        <motion.div
          style={{ scale: heroScale }}
          className="relative w-full max-w-[1500px] h-[72vh] min-h-[540px] rounded-[2rem] overflow-hidden shadow-2xl flex items-center justify-center p-6 md:p-16 text-center border border-white/10"
        >
          <div className="absolute inset-0 z-0">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-black/20 to-transparent" />
          </div>

          <div className="relative z-10 w-full max-w-4xl flex flex-col items-center bg-[#052E26]/65 backdrop-blur-xl border border-[var(--color-accent)]/20 shadow-2xl rounded-3xl p-8 md:p-14 mt-auto mb-6 md:mb-14">
            {project.appTypes && project.appTypes.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 mb-5">
                {project.appTypes.map((type) => (
                  <span
                    key={type}
                    className="text-[11px] font-bold px-3.5 py-1 rounded-full bg-[var(--color-accent)] text-black tracking-wide"
                  >
                    {type}
                  </span>
                ))}
              </div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-5 text-center text-white drop-shadow-xl"
            >
              {leadingTitle}{" "}
              {lastWord ? <span className="text-outline">{lastWord}</span> : project.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base md:text-xl max-w-2xl font-light text-center text-white/90 leading-relaxed"
            >
              {project.description}
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* About the Project (Word Reveal) */}
      <section className="relative w-full min-h-[45vh] flex flex-col items-center justify-center py-20 md:py-28 px-6 overflow-hidden">
        <div className="relative z-10 flex flex-col items-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-white text-center"
          >
            About the <span className="text-outline">Project</span>
          </motion.h2>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.04, delayChildren: 0.15 }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="text-xl md:text-2xl lg:text-3xl font-light leading-snug text-white flex flex-wrap justify-center gap-x-1.5 md:gap-x-2 gap-y-1"
          >
            {aboutWords.map((word, idx) => (
              <motion.span key={`${word}-${idx}`} variants={wordVariants}>
                {word}
              </motion.span>
            ))}
          </motion.p>
        </div>
      </section>

      {/* Challenge, Solution & Metadata Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          <div className="lg:col-span-8 flex flex-col gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
                The <span className="text-outline">Challenge</span>
              </h2>
              <p className="text-lg md:text-xl text-neutral-300 leading-relaxed font-light">
                {project.challenge ||
                  "Building scalable, high-performance applications requires meticulous planning and architecture to ensure a flawless user experience."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
                The <span className="text-outline">Solution</span>
              </h2>
              <p className="text-lg md:text-xl text-neutral-300 leading-relaxed font-light">
                {project.solution ||
                  "We leveraged modern web technologies and optimized rendering strategies to deliver a fast, responsive, and visually polished application."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              {project.liveUrl && project.liveUrl !== "#" && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-black font-bold text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,229,153,0.3)]"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {project.githubUrl && project.githubUrl !== "#" && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all"
                >
                  <span>Source Code</span>
                  <Code2 className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Metadata Sidebar */}
          <div className="lg:col-span-3 lg:col-start-10 flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                Role
              </h4>
              <p className="text-lg font-medium text-white">
                {project.role || "Full-Stack Developer"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                Industry
              </h4>
              <p className="text-lg font-medium text-white">
                {project.industry || "Design & Tech"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">
                Tech Stack
              </h4>
              <ul className="flex flex-col gap-3">
                {techList.map((tech) => (
                  <li key={tech} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                    <span className="text-base text-white/85">{tech}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Grid + Fullscreen Lightbox */}
      {gallery.length > 0 && (
        <section className="w-full max-w-[1600px] mx-auto px-6 py-16 md:py-24">
          <div className="mb-10 flex items-center gap-4">
            <div className="accent-line" />
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Visual Showcase
            </span>
          </div>

          <div className={`${masonryColsClass} gap-5 space-y-5`}>
            {gallery.map((imgSrc, idx) => (
              <motion.div
                key={`${imgSrc}-${idx}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.08 }}
                onClick={() => setLightboxIdx(idx)}
                className="w-full rounded-2xl overflow-hidden bg-[#052E26]/60 border border-white/10 hover:border-[var(--color-accent)]/50 break-inside-avoid relative group cursor-pointer shadow-xl"
              >
                <img
                  src={imgSrc}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold text-xs sm:text-sm uppercase tracking-widest backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 bg-white/10 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close fullscreen preview"
              className="absolute top-6 right-6 md:top-8 md:right-8 text-white/60 hover:text-white z-50 p-2 transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 md:left-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white z-50 p-3 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-10 h-10" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextSlide();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 md:right-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white z-50 p-3 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-10 h-10" />
                </button>
              </>
            )}

            <div className="w-full h-full flex items-center justify-center p-6 md:p-12 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={lightboxIdx}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  src={gallery[lightboxIdx]}
                  alt={`${project.title} preview ${lightboxIdx + 1}`}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-[90vw] max-h-[82vh] w-auto h-auto object-contain rounded-lg shadow-2xl cursor-default"
                />
              </AnimatePresence>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 font-mono tracking-[0.3em] text-xs uppercase">
              {lightboxIdx + 1} / {gallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Next Project / Back to Portfolio Banner */}
      <section className="group relative w-full py-24 md:py-32 flex items-center justify-center overflow-hidden border-t border-white/10">
        {hasMultipleProjects && nextProject ? (
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="relative z-10 flex flex-col items-center cursor-pointer bg-transparent border-0"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-4">
              Next Project
            </span>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter text-center px-4 text-white">
              {nextProject.title}
            </h2>
            <div className="mt-8 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[var(--color-accent)] group-hover:border-[var(--color-accent)] group-hover:text-black transition-all duration-300">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </button>
        ) : (
          <button
            type="button"
            onClick={onBack}
            className="relative z-10 flex flex-col items-center cursor-pointer bg-transparent border-0"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-4">
              Back to Portfolio
            </span>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter text-center px-4 text-white">
              All Projects
            </h2>
            <div className="mt-8 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[var(--color-accent)] group-hover:border-[var(--color-accent)] group-hover:text-black transition-all duration-300">
              <ArrowLeft className="w-6 h-6" />
            </div>
          </button>
        )}

        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-20 scale-110 group-hover:scale-100 transition-all duration-1000 ease-out pointer-events-none">
          <img
            src={(nextProject || project).image}
            alt="Preview"
            className="w-full h-full object-cover blur-sm"
          />
        </div>
      </section>
    </main>
  );
};

export default ProjectCaseStudy;
