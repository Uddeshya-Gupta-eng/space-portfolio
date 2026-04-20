import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../constants";

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navLinks.map((l) => document.getElementById(l.id));
      const scrollPos = window.scrollY + window.innerHeight / 3;

      sections.forEach((section) => {
        if (!section) return;
        if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-dark shadow-lg shadow-black/50" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="font-orbitron text-lg font-bold"
            style={{
              background: "linear-gradient(135deg, #06b6d4, #7c3aed)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            UG
            <span className="text-space-text/40 text-xs ml-2 font-inter">.dev</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative px-4 py-2 rounded-full font-orbitron text-xs tracking-widest uppercase transition-all duration-300 ${
                  active === link.id
                    ? "text-white"
                    : "text-space-text/50 hover:text-space-text/80"
                }`}
              >
                {active === link.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-full"
                    style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3))", border: "1px solid rgba(124,58,237,0.4)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{link.icon} {link.title}</span>
              </button>
            ))}
          </div>

          {/* CTA + mobile btn */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:uddeshyagupta95@gmail.com"
              className="hidden md:block glass rounded-full px-5 py-2 text-xs font-orbitron text-space-cyan border border-space-cyan/30 hover:border-space-cyan/70 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300 tracking-widest uppercase"
            >
              Hire Me 🚀
            </a>
            {/* Mobile menu btn */}
            <button
              className="md:hidden glass rounded-full w-10 h-10 flex flex-col items-center justify-center gap-1.5 border border-white/10"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <div className={`w-4 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
              <div className={`w-4 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
              <div className={`w-4 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-dark border-t border-white/10 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`text-left px-4 py-3 rounded-xl font-orbitron text-sm tracking-widest uppercase transition-all duration-300 ${
                      active === link.id
                        ? "text-space-cyan bg-space-cyan/10 border border-space-cyan/30"
                        : "text-space-text/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.icon} {link.title}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
