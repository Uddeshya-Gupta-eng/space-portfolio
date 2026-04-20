import { useEffect, useRef, useMemo } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";

// Lightweight CSS-only star field — no WebGL overhead at all
function CSSStars() {
  const stars = useMemo(() => {
    return Array.from({ length: 120 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      dur: (Math.random() * 4 + 2).toFixed(1),
      delay: (Math.random() * 5).toFixed(1),
      opacity: (Math.random() * 0.5 + 0.2).toFixed(2),
    }));
  }, []);

  return (
    <div className="css-stars" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            "--dur": `${s.dur}s`,
            "--delay": `${s.delay}s`,
            "--opacity": s.opacity,
          }}
        />
      ))}
    </div>
  );
}

// Custom cursor
function CustomCursor() {
  const cursorRef = useRef();
  const dotRef = useRef();

  useEffect(() => {
    let rafId;
    const handleMouseMove = (e) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (cursorRef.current) {
          cursorRef.current.style.left = e.clientX + "px";
          cursorRef.current.style.top = e.clientY + "px";
        }
        if (dotRef.current) {
          dotRef.current.style.left = e.clientX + "px";
          dotRef.current.style.top = e.clientY + "px";
        }
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor hidden md:block" />
      <div ref={dotRef} className="cursor-dot hidden md:block" />
    </>
  );
}

function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="nebula-blob w-60 h-60 bg-purple-800 bottom-0 right-0 opacity-20" />
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="font-orbitron text-space-text/30 text-sm tracking-widest">UDDESHYA GUPTA</p>
        <p className="text-space-text/20 text-xs font-inter mt-2">
          Crafted with ❤️ across the cosmos · {new Date().getFullYear()}
        </p>
        <div className="flex justify-center gap-6 mt-4">
          {["🌙", "🌍", "🌌", "🛰️", "🚀"].map((icon, i) => {
            const ids = ["hero", "about", "projects", "skills", "contact"];
            return (
              <span
                key={i}
                className="text-lg opacity-20 hover:opacity-60 transition-opacity cursor-pointer"
                onClick={() => document.getElementById(ids[i])?.scrollIntoView({ behavior: "smooth" })}
              >
                {icon}
              </span>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen" style={{ background: "linear-gradient(to bottom, #020010, #0a0020)" }}>
      <CustomCursor />
      {/* CSS star background — zero WebGL cost */}
      <CSSStars />
      <Loader />
      <Navbar />
      <ScrollProgress />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
