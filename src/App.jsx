import React, { useState, useEffect } from "react";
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
import { ScrollReveal } from "./components/ScrollReveal";

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Initialize Lenis Ultra-Smooth Inertia Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.1
    });

    let reqId;
    function raf(time) {
      lenis.raf(time);
      reqId = requestAnimationFrame(raf);
    }
    reqId = requestAnimationFrame(raf);

    // Smooth anchor navigation
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest("a");
      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        const targetElement = document.querySelector(anchor.hash);
        if (targetElement) {
          e.preventDefault();
          lenis.scrollTo(targetElement, { offset: -20 });
        }
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(reqId);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] selection:bg-[var(--color-accent)] selection:text-black relative">
      {/* Intro Preloader */}
      <Preloader onFinish={() => setPreloaderDone(true)} />

      {/* Header & Sticky Navbar */}
      <Navbar />

      {/* Main Content */}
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
          <Projects />
        </ScrollReveal>
        <ScrollReveal yOffset={60} amount={0.12}>
          <Contact />
        </ScrollReveal>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
