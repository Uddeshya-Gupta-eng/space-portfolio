import { useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EarthPlanet from "../canvas/EarthPlanet";
import LazyCanvas from "../canvas/LazyCanvas";
import { personalInfo, education, certificates } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef();
  const contentRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-container section-gradient-cyan relative overflow-hidden">
      <div className="nebula-blob w-80 h-80 bg-cyan-600 -top-20 -right-20" style={{ animationDelay: "2s" }} />
      <div className="nebula-blob w-60 h-60 bg-blue-700 bottom-0 left-0" style={{ animationDelay: "5s" }} />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        {/* 3D Earth — lazy mounted, no Stars (CSS stars handle background) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-[420px] lg:h-[500px] relative"
        >
          <LazyCanvas
            camera={{ position: [0, 0, 7], fov: 50 }}
            style={{ width: "100%", height: "100%" }}
          >
            <ambientLight intensity={0.3} />
            <EarthPlanet />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
          </LazyCanvas>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-1 text-xs font-orbitron text-space-gold tracking-wider">
            📍 Varanasi, India
          </div>
        </motion.div>

        {/* Content */}
        <div ref={contentRef} className="space-y-8 opacity-0">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">🌍</span>
              <span className="text-space-cyan/60 font-orbitron text-sm tracking-widest uppercase">Planet Earth</span>
            </div>
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white">
              About <span style={{ color: "#06b6d4" }}>Me</span>
            </h2>
            <div className="h-1 w-24 mt-3 rounded-full bg-gradient-to-r from-space-cyan to-space-purple" />
          </div>

          <p className="font-inter text-space-text/75 leading-relaxed text-lg">
            I'm a <span className="text-space-cyan font-semibold">Computer Science Engineering</span> student at KIET Group of Institutions,
            passionate about building scalable, performant web applications. With a strong foundation in{" "}
            <span className="text-space-gold font-semibold">React.js, Node.js, and modern web technologies</span>, I love solving
            real-world problems through elegant code. From civic tech platforms to music streaming apps — I build with purpose.
          </p>

          <div>
            <h3 className="font-orbitron text-lg font-semibold text-white mb-4">🎓 Education</h3>
            <div className="space-y-3">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="glass rounded-xl p-4 border border-space-cyan/10 hover:border-space-cyan/40 transition-all duration-300"
                >
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <p className="font-orbitron text-sm font-semibold text-white">{edu.institution}</p>
                      <p className="text-space-text/60 text-sm mt-1">{edu.degree}</p>
                    </div>
                    <span className="text-space-gold text-xs font-orbitron bg-space-gold/10 px-3 py-1 rounded-full whitespace-nowrap">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-space-text/40 text-xs mt-2">📍 {edu.location}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-orbitron text-lg font-semibold text-white mb-3">🏆 Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {certificates.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-full px-4 py-2 text-xs font-inter border border-space-purple/20 hover:border-space-purple/60 transition-all duration-300 hover:scale-105 cursor-default"
                  title={`${cert.issuer} — ${cert.year}`}
                >
                  {cert.icon} {cert.title}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
