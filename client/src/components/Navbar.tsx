/**
 * Navbar - High-End Editorial Magazine Style
 * Design: Transparent on hero, solid ivory on scroll
 * Colors: Forest green text, gold accent
 */

import { useState, useEffect } from "react";

const navItems = [
  { label: "市场概况", href: "#overview" },
  { label: "产业链", href: "#value-chain" },
  { label: "应用场景", href: "#applications" },
  { label: "竞争格局", href: "#players" },
  { label: "政策与展望", href: "#outlook" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.98_0.008_90)]/95 backdrop-blur-md shadow-sm border-b border-[oklch(0.88_0.015_90)]"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-[oklch(0.32_0.09_155)] flex items-center justify-center">
              <span className="text-[oklch(0.72_0.12_75)] font-display font-bold text-sm">织</span>
            </div>
            <div>
              <div
                className={`font-display font-bold text-sm leading-tight transition-colors duration-300 ${
                  scrolled ? "text-[oklch(0.32_0.09_155)]" : "text-white"
                }`}
              >
                智能传感织物
              </div>
              <div
                className={`font-data text-xs transition-colors duration-300 ${
                  scrolled ? "text-[oklch(0.52_0.015_60)]" : "text-white/70"
                }`}
              >
                市场深度洞察 2026
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`font-sans-cn text-sm font-medium transition-all duration-200 hover:text-[oklch(0.72_0.12_75)] relative group ${
                  scrolled ? "text-[oklch(0.35_0.01_60)]" : "text-white/90"
                }`}
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[oklch(0.72_0.12_75)] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden flex flex-col gap-1.5 p-2 transition-colors ${
              scrolled ? "text-[oklch(0.32_0.09_155)]" : "text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[oklch(0.98_0.008_90)] border-t border-[oklch(0.88_0.015_90)] shadow-lg">
          <div className="container py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-left px-4 py-3 text-sm font-medium text-[oklch(0.35_0.01_60)] hover:text-[oklch(0.32_0.09_155)] hover:bg-[oklch(0.94_0.015_90)] rounded-md transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
