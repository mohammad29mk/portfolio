import React, { useEffect } from "react";
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Layers, Briefcase, MapPin } from "lucide-react";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#052E26] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-10 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 float-right z-20 w-10 h-10 -mr-2 -mt-2 rounded-full bg-white/10 hover:bg-[var(--color-accent)] hover:text-black transition-all flex items-center justify-center cursor-pointer border border-white/10"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] font-semibold">
              {project.category}
            </span>
            {project.badges?.map((badge, idx) => (
              <span
                key={idx}
                className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-neutral-300"
              >
                {badge}
              </span>
            ))}
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-2">
            {project.title}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-medium">
            {project.subTitle}
          </p>
        </div>

        {/* Project Image */}
        {project.image && (
          <div className="w-full aspect-[16/9] rounded-xl overflow-hidden mb-8 border border-white/10 bg-black/40">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 mb-8">
          {project.role && (
            <div className="flex items-start gap-3">
              <Briefcase className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase tracking-wider font-mono text-neutral-500 block">
                  Role
                </span>
                <span className="text-sm font-medium text-neutral-200">
                  {project.role}
                </span>
              </div>
            </div>
          )}

          {project.industry && (
            <div className="flex items-start gap-3">
              <Layers className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase tracking-wider font-mono text-neutral-500 block">
                  Industry
                </span>
                <span className="text-sm font-medium text-neutral-200">
                  {project.industry}
                </span>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-neutral-500 block">
                Location
              </span>
              <span className="text-sm font-medium text-neutral-200">
                Gujarat, India
              </span>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="mb-8">
          <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--color-accent)] mb-3">
            // Project Overview
          </h3>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            {project.fullDescription || project.description}
          </p>
        </div>

        {/* Challenge & Solution Grid */}
        {(project.challenge || project.solution) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {project.challenge && (
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
                  <AlertCircle size={16} />
                  <span>The Challenge</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            )}

            {project.solution && (
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[var(--color-accent)] text-sm font-semibold">
                  <CheckCircle2 size={16} />
                  <span>The Solution</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tech Stack */}
        {(project.techStack || project.tags) && (
          <div className="mb-8">
            <h3 className="text-sm font-mono uppercase tracking-wider text-neutral-400 mb-3">
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {(project.techStack || project.tags).map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono px-3 py-1.5 rounded-md bg-white/5 text-neutral-300 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Project Gallery Screenshots */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--color-accent)] mb-3">
              // Project Gallery
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.gallery.map((imgSrc, idx) => (
                <div
                  key={idx}
                  className="rounded-xl overflow-hidden border border-white/10 bg-black/40 aspect-[16/10] hover:border-[var(--color-accent)]/50 transition-colors"
                >
                  <img
                    src={imgSrc}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-6 border-t border-white/10 flex-wrap">
          {project.liveUrl && project.liveUrl !== "#" && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-accent)] text-black font-semibold text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0, 229, 153,0.3)]"
            >
              <span>Visit Live Website</span>
              <ExternalLink size={16} />
            </a>
          )}

          {project.githubUrl && project.githubUrl !== "#" && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-all"
            >
              <Github size={16} />
              <span>Source Code</span>
            </a>
          )}

          <button
            onClick={onClose}
            className="ml-auto px-5 py-2.5 rounded-xl text-neutral-400 hover:text-white text-sm transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;

