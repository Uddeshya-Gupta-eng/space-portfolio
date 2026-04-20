import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { navLinks } from "../constants";

export default function ScrollProgress() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((l) => document.getElementById(l.id));
      const scrollPos = window.scrollY + window.innerHeight / 2;
      sections.forEach((section, i) => {
        if (!section) return;
        if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
          setActive(i);
        }
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="scroll-progress hidden md:flex">
      {/* Rocket ship */}
      <div className="text-base mb-2 animate-float">🚀</div>
      <div className="w-px h-4 bg-white/10" />

      {navLinks.map((link, i) => (
        <button
          key={link.id}
          onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" })}
          title={link.title}
          className="group relative"
        >
          <div className={`progress-dot ${active === i ? "active" : ""}`} />
          {/* Tooltip */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 glass rounded-lg px-3 py-1 text-xs font-orbitron text-space-text/80 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {link.icon} {link.title}
          </div>
        </button>
      ))}

      <div className="w-px h-4 bg-white/10" />
      <div className="text-base mt-2 opacity-40">🌍</div>
    </div>
  );
}
