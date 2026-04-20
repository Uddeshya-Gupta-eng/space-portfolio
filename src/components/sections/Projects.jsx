import { useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import GalaxyParticles from "../canvas/GalaxyParticles";
import Spaceships from "../canvas/Spaceship";
import LazyCanvas from "../canvas/LazyCanvas";
import { projects } from "../../constants";

function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-dark rounded-2xl p-6 border cursor-pointer card-hover group relative overflow-hidden"
      style={{ borderColor: `${project.color}33` }}
      onClick={() => onOpen(project)}
    >
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
        style={{ background: project.glowColor }}
      />
      <div className="flex justify-between items-start mb-4">
        <div className="text-4xl">{project.icon}</div>
        <span
          className="text-xs font-orbitron px-3 py-1 rounded-full border"
          style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}15` }}
        >
          {project.planet}
        </span>
      </div>
      <h3 className="font-orbitron text-xl font-bold text-white">{project.title}</h3>
      <p className="text-space-text/50 text-sm mt-1 font-inter">{project.subtitle}</p>
      <p className="text-space-text/65 text-sm mt-4 font-inter leading-relaxed line-clamp-2">
        {project.description[0]}
      </p>
      <div className="flex flex-wrap gap-2 mt-5">
        {project.tech.slice(0, 3).map((t) => (
          <span key={t} className="skill-tag text-xs" style={{ color: project.color, borderColor: `${project.color}40` }}>
            {t}
          </span>
        ))}
        {project.tech.length > 3 && <span className="skill-tag text-xs">+{project.tech.length - 3}</span>}
      </div>
      <div
        className="mt-5 flex items-center gap-2 text-sm font-orbitron opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
        style={{ color: project.color }}
      >
        <span>Explore Project</span>
        <span>→</span>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
        <motion.div
          className="relative glass-dark rounded-3xl p-8 max-w-xl w-full border"
          style={{ borderColor: `${project.color}40` }}
          initial={{ scale: 0.8, y: 40 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 40 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-30"
            style={{ background: project.glowColor }}
          />
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-5xl">{project.icon}</span>
              <h3 className="font-orbitron text-2xl font-bold text-white mt-2">{project.title}</h3>
              <p style={{ color: project.color }} className="text-sm font-inter mt-1">{project.subtitle}</p>
            </div>
            <button onClick={onClose} className="glass rounded-full w-10 h-10 flex items-center justify-center text-space-text/60 hover:text-white transition-all">✕</button>
          </div>
          <div className="space-y-3 mb-6">
            {project.description.map((d, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ background: project.color }} />
                <p className="text-space-text/75 text-sm font-inter leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-space-text/40 text-xs font-orbitron mb-3 uppercase tracking-widest">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="skill-tag" style={{ color: project.color, borderColor: `${project.color}40` }}>{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-container section-gradient-gold relative overflow-hidden">
      <div className="nebula-blob w-96 h-96 bg-yellow-600 -top-20 -left-10" style={{ animationDelay: "1s" }} />
      <div className="nebula-blob w-72 h-72 bg-purple-800 bottom-0 right-0" style={{ animationDelay: "4s" }} />

      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-3xl">🌌</span>
            <span className="text-space-gold/60 font-orbitron text-sm tracking-widest uppercase">Galaxy Cluster</span>
          </div>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white">
            My <span style={{ color: "#f59e0b" }}>Projects</span>
          </h2>
          <p className="text-space-text/60 font-inter mt-4 max-w-lg mx-auto">
            Each project is a unique planet — click to explore the universe of code I've built.
          </p>
          <div className="h-1 w-24 mt-4 mx-auto rounded-full bg-gradient-to-r from-space-gold to-space-purple" />
        </motion.div>

        {/* Galaxy canvas — lazy loaded, no extra Stars */}
        <div className="relative h-52 mb-8 rounded-2xl overflow-hidden">
          <LazyCanvas
            camera={{ position: [0, 8, 0], fov: 60 }}
            style={{ width: "100%", height: "100%" }}
          >
            <ambientLight intensity={0.5} />
            <GalaxyParticles />
            <Spaceships count={1} />
          </LazyCanvas>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <p className="font-orbitron text-space-gold/60 text-sm tracking-widest uppercase animate-pulse">
              ✨ Galaxy Cluster — 4 Missions Completed
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020010]" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={setSelectedProject} />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
