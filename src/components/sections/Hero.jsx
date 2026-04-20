import { useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import gsap from "gsap";
import Stars from "../canvas/Stars";
import Moon from "../canvas/Moon";
import Spaceships from "../canvas/Spaceship";
import LazyCanvas from "../canvas/LazyCanvas";
import { personalInfo } from "../../constants";

export default function Hero() {
  const titleRef = useRef();
  const subtitleRef = useRef();
  const ctaRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(titleRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" })
      .fromTo(subtitleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.6")
      .fromTo(ctaRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }, "-=0.4");
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden">
      {/* Nebula blobs */}
      <div className="nebula-blob w-96 h-96 bg-purple-700 top-10 left-10" style={{ animationDelay: "0s" }} />
      <div className="nebula-blob w-72 h-72 bg-cyan-500 bottom-20 right-20" style={{ animationDelay: "3s" }} />
      <div className="nebula-blob w-64 h-64 bg-pink-600 top-1/2 left-1/2" style={{ animationDelay: "6s" }} />

      {/* 3D Canvas — hero gets the main WebGL context */}
      <div className="canvas-container">
        <LazyCanvas
          camera={{ position: [0, 0, 10], fov: 60 }}
          style={{ width: "100%", height: "100%" }}
        >
          <ambientLight intensity={0.2} />
          <Stars count={2000} />
          <Moon />
          <Spaceships count={2} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 4}
          />
        </LazyCanvas>
      </div>

      {/* Content */}
      <div className="content-overlay absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-full px-6 py-2 mb-8 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm font-inter text-space-text/70 tracking-wider uppercase">
            Available for internships &amp; collaborations
          </span>
        </motion.div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black opacity-0 leading-tight"
        >
          <span className="block text-white">UDDESHYA</span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #06b6d4, #7c3aed, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            GUPTA
          </span>
        </h1>

        {/* Subtitle */}
        <div ref={subtitleRef} className="mt-6 opacity-0">
          <p className="font-inter text-lg md:text-xl text-space-text/80 max-w-xl">
            {personalInfo.subtitle}
          </p>
          <p className="font-orbitron text-sm md:text-base text-space-cyan/70 mt-3 tracking-widest uppercase">
            {personalInfo.tagline}
          </p>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="mt-10 opacity-0 flex flex-col sm:flex-row gap-4 items-center">
          <button className="btn-primary" onClick={scrollToAbout}>
            🚀 Begin the Journey
          </button>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="glass rounded-full px-8 py-3 font-orbitron text-sm font-semibold text-space-text/80 hover:text-white transition-all duration-300 hover:border-space-cyan border border-transparent tracking-widest uppercase"
          >
            🐙 GitHub
          </a>
        </div>

        {/* Social row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-10 flex gap-6 items-center"
        >
          {[
            { icon: "💼", label: "LinkedIn",      href: personalInfo.linkedin },
            { icon: "📧", label: "Email",          href: `mailto:${personalInfo.email}` },
            { icon: "🏆", label: "LeetCode",       href: personalInfo.leetcode },
            { icon: "🟢", label: "GeeksForGeeks",  href: personalInfo.geeksforgeeks },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-2xl hover:scale-125 transition-transform duration-200"
              title={link.label}
            >
              {link.icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-space-text/40 text-xs font-orbitron tracking-widest uppercase">Scroll to Explore</span>
        <div className="w-px h-16 bg-gradient-to-b from-space-cyan to-transparent animate-pulse" />
        <div className="w-2 h-2 rounded-full bg-space-cyan animate-bounce" />
      </motion.div>
    </section>
  );
}
