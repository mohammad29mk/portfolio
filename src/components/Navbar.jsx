import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

const Navbar = ({ isCaseStudyPage = false, onNavigateHome }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(isCaseStudyPage ? "projects" : "about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef(null);
  const { personal } = portfolioData;

  useEffect(() => {
    const sectionIds = ["about", "education", "skills", "services", "experience", "projects", "contact"];

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (isCaseStudyPage) {
        setActiveSection("projects");
        return;
      }

      // If near the bottom of the page, highlight Contact
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      // Use viewport-relative getBoundingClientRect().top so ScrollReveal transforms
      // don't distort offsetTop into 0 before sections are revealed
      const triggerY = Math.min(260, window.innerHeight * 0.35);
      let currentSection = sectionIds[0];

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          currentSection = sectionIds[i];
          break;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isCaseStudyPage]);

  // Update sliding pill position accurately across font loads, resizes, and section changes
  const updatePill = useCallback(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const activeBtn = navEl.querySelector(`[data-section="${activeSection}"]`);
    if (!activeBtn) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const navRect = navEl.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (navRect.width === 0 || btnRect.width === 0) return;

    setPillStyle({
      left: btnRect.left - navRect.left - navEl.clientLeft,
      width: btnRect.width,
      opacity: 1
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    updatePill();
  }, [updatePill]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const resizeObserver = new ResizeObserver(() => {
      updatePill();
    });
    resizeObserver.observe(navEl);
    navEl.querySelectorAll("[data-section]").forEach((el) => {
      resizeObserver.observe(el);
    });

    window.addEventListener("resize", updatePill);

    let cancelled = false;
    const fontSet = document.fonts;
    if (fontSet) {
      fontSet.ready.then(() => {
        if (!cancelled) updatePill();
      });
      fontSet.addEventListener("loadingdone", updatePill);
    }

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePill);
      if (fontSet) {
        fontSet.removeEventListener("loadingdone", updatePill);
      }
    };
  }, [updatePill]);

  const handleNavClick = (e, href) => {
    setMobileMenuOpen(false);
    if (isCaseStudyPage && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
      return;
    }
    // Let App.jsx's Lenis anchor handler smoothly scroll without native scrollIntoView conflict;
    // fallback to scrollIntoView for #home if no element exists (scrolls to top)
    if (href === "#home" && !document.querySelector("#home")) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-500 py-4 ${
          scrolled
            ? "bg-[#0A1F1A]/85 backdrop-blur-md border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        <nav className="w-full max-w-[1320px] mx-auto flex items-center justify-between relative px-6 md:px-12">
          
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="inline-flex items-center gap-2.5 transition-transform hover:scale-105 group py-1"
          >
            <img
              src="/mohammad-logo-white.png"
              alt="Mohammad Maknojiya"
              className="h-8 sm:h-9 md:h-10 lg:h-[42px] w-auto object-contain transition-all duration-300 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
            />
          </a>

          {/* Desktop Nav Items */}
          <div
            ref={navRef}
            className="hidden md:flex items-center gap-1 relative rounded-full p-1.5 backdrop-blur-md transition-all duration-300 bg-[#052E26]/75 border border-[var(--color-accent)]/25 shadow-lg"
          >
            {/* Sliding Active Pill */}
            <div
              className="absolute inset-y-1.5 bg-[var(--color-accent)] rounded-full transition-all duration-300 ease-out z-0 shadow-[0_0_15px_rgba(0,229,153,0.35)]"
              style={{
                left: `${pillStyle.left}px`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity
              }}
            />

            {navLinks.map((item) => {
              const secId = item.href.substring(1);
              const isActive = activeSection === secId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  data-section={secId}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative z-10 px-2.5 lg:px-3.5 xl:px-4 py-1.5 rounded-full text-[12px] lg:text-[13px] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-black font-bold"
                      : "text-emerald-100/75 font-medium hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span className="inline-grid place-items-center">
                    <span
                      className="col-start-1 row-start-1 invisible font-bold select-none"
                      aria-hidden="true"
                    >
                      {item.label}
                    </span>
                    <span className="col-start-1 row-start-1">{item.label}</span>
                  </span>
                </a>
              );
            })}
          </div>

          {/* Desktop Hire Me CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden md:inline-flex items-center justify-center bg-[var(--color-accent)] text-black font-bold text-[12px] lg:text-[13px] px-4 lg:px-5 py-2 rounded-full whitespace-nowrap transition-all duration-300 hover:brightness-110 hover:scale-[1.03] shadow-[0_0_18px_rgba(0,229,153,0.3)]"
          >
            Hire Me
          </a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl transition-all border bg-white/5 border-white/10 text-white hover:bg-white/10 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[80] bg-[#0A1F1A]/95 backdrop-blur-2xl md:hidden flex flex-col pt-28 px-8 pb-10 justify-between">
          <div className="flex flex-col gap-6">
            <span className="text-xs font-mono tracking-widest text-[var(--color-accent)] uppercase">
              // Navigation
            </span>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-display font-bold text-2xl text-neutral-300 hover:text-[var(--color-accent)] transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} className="text-neutral-600" />
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4 pt-8 border-t border-white/10">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="w-full text-center bg-[var(--color-accent)] text-black font-bold py-3.5 rounded-xl text-sm shadow-[0_0_20px_rgba(0,229,153,0.3)]"
            >
              Hire Me Now
            </a>
            <div className="text-center text-xs text-neutral-500 font-mono">
              {personal.email}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
