import React, { useState, useEffect, useRef } from "react";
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

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef(null);
  const { personal } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sectionIds = ["about", "education", "skills", "services", "experience", "projects", "contact"];
      const scrollPos = window.scrollY + 250;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update sliding pill position
  useEffect(() => {
    if (!navRef.current) return;
    const activeBtn = navRef.current.querySelector(`[data-section="${activeSection}"]`);
    if (activeBtn) {
      setPillStyle({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        opacity: 1
      });
    } else {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [activeSection]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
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
              className="absolute top-1/2 -translate-y-1/2 h-8 bg-[var(--color-accent)] rounded-full transition-all duration-300 ease-out z-0 shadow-[0_0_15px_rgba(0, 229, 153,0.35)]"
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
                  className={`relative z-10 px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-black font-bold"
                      : "text-emerald-100/75 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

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
              className="w-full text-center bg-[var(--color-accent)] text-black font-bold py-3.5 rounded-xl text-sm shadow-[0_0_20px_rgba(0, 229, 153,0.3)]"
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
