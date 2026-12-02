import React, { useState, useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import SkillsPhysics from "./components/SkillsPhysics";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectCaseStudy from "./components/ProjectCaseStudy";
import { ScrollReveal } from "./components/ScrollReveal";
import { portfolioData } from "./data/portfolioData";

const getProjectIdFromPath = (pathname) => {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
};

function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);
  const [preloaderDone, setPreloaderDone] = useState(() =>
    Boolean(getProjectIdFromPath(window.location.pathname))
  );
  const lenisRef = useRef(null);
  const pendingHashRef = useRef(null);

  const projects = portfolioData.projects || [];
  const activeProjectId = getProjectIdFromPath(currentPath);
  const activeProjectIndex = activeProjectId
    ? projects.findIndex((p) => p.id === activeProjectId)
    : -1;
  const activeProject =
    activeProjectIndex >= 0 ? projects[activeProjectIndex] : null;
  const nextProject =
    projects.length > 1 && activeProjectIndex >= 0
      ? projects[(activeProjectIndex + 1) % projects.length]
      : null;

  const navigateToProject = useCallback((project) => {
    if (!project) return;
    const targetPath = `/projects/${encodeURIComponent(project.id)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    setCurrentPath(targetPath);
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, []);

  const navigateHome = useCallback((hash = "") => {
    pendingHashRef.current = hash || null;
    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
    }
    setCurrentPath("/");
  }, []);

  // Scroll to target section after returning from Case Study page to Home
  useEffect(() => {
    if (activeProject) return;
    const hash = pendingHashRef.current;
    if (!hash) return;
    pendingHashRef.current = null;

    const timer = setTimeout(() => {
      lenisRef.current?.resize();
      if (hash === "#home") {
        lenisRef.current?.scrollTo(0, { immediate: false });
        return;
      }
      const targetElement = document.querySelector(hash);
      if (targetElement) {
        lenisRef.current?.scrollTo(targetElement, { offset: -20 });
      }
    }, 80);

    return () => clearTimeout(timer);
  }, [activeProject]);

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      setCurrentPath(nextPath);
      if (getProjectIdFromPath(nextPath)) {
        lenisRef.current?.scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Initialize Lenis Ultra-Smooth Inertia Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.1
    });
    lenisRef.current = lenis;

    let reqId;
    function raf(time) {
      lenis.raf(time);
      reqId = requestAnimationFrame(raf);
    }
    reqId = requestAnimationFrame(raf);

    // Smooth anchor navigation (handles both Home and Case Study -> Home section links)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest("a");
      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        const targetElement = document.querySelector(anchor.hash);
        if (targetElement) {
          e.preventDefault();
          lenis.scrollTo(targetElement, { offset: -20 });
        } else if (getProjectIdFromPath(window.location.pathname)) {
          e.preventDefault();
          navigateHome(anchor.hash);
        }
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(reqId);
      document.removeEventListener("click", handleAnchorClick);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [navigateHome]);

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] selection:bg-[var(--color-accent)] selection:text-black relative">
      {/* Intro Preloader (skipped when opening a case study URL directly) */}
      {!preloaderDone && <Preloader onFinish={() => setPreloaderDone(true)} />}

      {/* Header & Sticky Navbar */}
      <Navbar
        isCaseStudyPage={Boolean(activeProject)}
        onNavigateHome={navigateHome}
      />

      {activeProject ? (
        <ProjectCaseStudy
          key={activeProject.id}
          project={activeProject}
          nextProject={nextProject}
          hasMultipleProjects={projects.length > 1}
          onBack={() => navigateHome("#projects")}
          onSelectProject={navigateToProject}
        />
      ) : (
        <main className="min-h-screen relative overflow-x-clip">
          <Hero />
          <ScrollReveal yOffset={60} amount={0.12}>
            <About />
          </ScrollReveal>
          <ScrollReveal yOffset={60} amount={0.12}>
            <Education />
          </ScrollReveal>
          <ScrollReveal yOffset={60} amount={0.12}>
            <SkillsPhysics />
          </ScrollReveal>
          <ScrollReveal yOffset={60} amount={0.12}>
            <Services />
          </ScrollReveal>
          <ScrollReveal yOffset={60} amount={0.12}>
            <Experience />
          </ScrollReveal>
          <ScrollReveal yOffset={60} amount={0.12}>
            <Projects onOpenProject={navigateToProject} />
          </ScrollReveal>
          <ScrollReveal yOffset={60} amount={0.12}>
            <Contact />
          </ScrollReveal>
        </main>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
