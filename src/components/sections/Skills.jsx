import { useState, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import OrbitRings from "../canvas/OrbitRings";
import LazyCanvas from "../canvas/LazyCanvas";
import { skills } from "../../constants";

// Tech icon mapping (emoji + color per tech)
const techIcons = {
  // Languages
  "C":          { icon: "🔷", color: "#5c9fd4" },
  "C++":        { icon: "🔹", color: "#004482" },
  "Java":       { icon: "☕", color: "#f89820" },
  "Python":     { icon: "🐍", color: "#3776ab" },
  "SQL":        { icon: "🗃️", color: "#f59e0b" },
  // Frontend
  "HTML":       { icon: "🌐", color: "#e34c26" },
  "CSS":        { icon: "🎨", color: "#264de4" },
  "JavaScript": { icon: "⚡", color: "#f7df1e" },
  "React.js":   { icon: "⚛️", color: "#61dafb" },
  "Tailwind CSS":{ icon: "💨", color: "#06b6d4" },
  // Backend
  "Node.js":    { icon: "🟢", color: "#68a063" },
  "Express.js": { icon: "🚂", color: "#ffffff" },
  "MongoDB":    { icon: "🍃", color: "#47a248" },
  // Tools
  "Git":        { icon: "🌿", color: "#f05032" },
  "GitHub":     { icon: "🐙", color: "#a78bfa" },
  "REST API":   { icon: "🔗", color: "#06b6d4" },
  "JSON":       { icon: "📋", color: "#f59e0b" },
  // Concepts
  "DSA":        { icon: "🧩", color: "#ec4899" },
  "OOP":        { icon: "🏗️", color: "#8b5cf6" },
  "Operating Systems": { icon: "💻", color: "#64748b" },
  "Computer Networks (CN)": { icon: "🌐", color: "#06b6d4" },
  // Relevant
  "API Integration":       { icon: "🔌", color: "#06b6d4" },
  "Responsive Design":     { icon: "📱", color: "#ec4899" },
  "Component-Based Architecture": { icon: "🧱", color: "#7c3aed" },
  "Lazy Loading":          { icon: "⚡", color: "#f59e0b" },
  "Code Splitting":        { icon: "✂️", color: "#10b981" },
};

const categoryConfig = [
  {
    id: "languages",
    label: "Languages",
    icon: "💻",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.08)",
    border: "rgba(6,182,212,0.3)",
    items: skills.languages,
    proficiency: [85, 80, 75, 72, 78],
    desc: "Core programming languages I build with",
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "🎨",
    color: "#7c3aed",
    bg: "rgba(124,58,237,0.08)",
    border: "rgba(124,58,237,0.3)",
    items: skills.frontend,
    proficiency: [90, 88, 92, 95, 85],
    desc: "Building stunning, responsive UIs",
  },
  {
    id: "backend",
    label: "Backend",
    icon: "⚙️",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.3)",
    items: skills.backend,
    proficiency: [82, 78, 70],
    desc: "Server-side development & databases",
  },
  {
    id: "tools",
    label: "Tools",
    icon: "🛠️",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.08)",
    border: "rgba(236,72,153,0.3)",
    items: skills.tools,
    proficiency: [88, 85, 80, 75],
    desc: "Dev tools and protocols in my workflow",
  },
  {
    id: "concepts",
    label: "CS Concepts",
    icon: "🧠",
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.3)",
    items: skills.concepts,
    proficiency: [88, 82, 78, 80],
    desc: "Foundational computer science knowledge",
  },
];

function SkillNode({ skill, color, index }) {
  const meta = techIcons[skill] || { icon: "⭐", color };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.07, type: "spring", stiffness: 200 }}
      className="skill-node flex flex-col items-center gap-2 cursor-default group"
      style={{ color: meta.color }}
    >
      {/* Hexagonal node */}
      <div
        className="relative w-16 h-16 flex items-center justify-center rounded-2xl border"
        style={{
          background: `${meta.color}12`,
          borderColor: `${meta.color}40`,
          boxShadow: `0 0 0 0 ${meta.color}40`,
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 20px ${meta.color}60, 0 0 40px ${meta.color}30`;
          e.currentTarget.style.borderColor = meta.color;
          e.currentTarget.style.background = `${meta.color}25`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0 0 0 0 ${meta.color}40`;
          e.currentTarget.style.borderColor = `${meta.color}40`;
          e.currentTarget.style.background = `${meta.color}12`;
        }}
      >
        <span className="text-2xl">{meta.icon}</span>
        {/* Orbit ring on hover */}
        <div
          className="absolute inset-0 rounded-2xl border opacity-0 group-hover:opacity-100 scale-110 group-hover:scale-125 transition-all duration-500"
          style={{ borderColor: `${meta.color}50` }}
        />
      </div>
      <span className="text-xs font-inter text-center leading-tight px-1" style={{ color: "rgba(226,232,240,0.7)" }}>
        {skill}
      </span>
    </motion.div>
  );
}

function CategoryCard({ cat, isActive, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04, y: -3 }}
      whileTap={{ scale: 0.97 }}
      className="skill-card text-left p-5 border w-full"
      style={{
        background: isActive ? cat.bg : "rgba(2,0,16,0.5)",
        borderColor: isActive ? cat.color : "rgba(255,255,255,0.08)",
        "--card-glow": cat.bg,
        boxShadow: isActive ? `0 0 25px ${cat.color}30, inset 0 0 25px ${cat.color}08` : "none",
      }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: `${cat.color}20`, border: `1px solid ${cat.color}40` }}
        >
          {cat.icon}
        </div>
        <div>
          <p className="font-orbitron text-sm font-bold text-white">{cat.label}</p>
          <p className="text-xs font-inter mt-0.5" style={{ color: `${cat.color}90` }}>
            {cat.items.length} technologies
          </p>
        </div>
        {isActive && (
          <div
            className="ml-auto w-2 h-2 rounded-full animate-pulse flex-shrink-0"
            style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
          />
        )}
      </div>
      <p className="text-xs font-inter" style={{ color: "rgba(226,232,240,0.45)" }}>{cat.desc}</p>
    </motion.button>
  );
}

function SkillProgressBars({ cat, visible }) {
  return (
    <div className="space-y-3">
      {cat.items.map((skill, i) => {
        const pct = cat.proficiency[i] ?? 75;
        const meta = techIcons[skill] || { icon: "⭐", color: cat.color };
        return (
          <div key={skill}>
            <div className="flex justify-between items-center mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-base">{meta.icon}</span>
                <span className="text-sm font-inter font-medium text-white">{skill}</span>
              </div>
              <span className="text-xs font-orbitron" style={{ color: cat.color }}>{pct}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              {visible && (
                <div
                  className="skill-bar-fill rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${cat.color}90, ${cat.color})`,
                    boxShadow: `0 0 8px ${cat.color}60`,
                    "--fill": `${pct}%`,
                    "--bar-delay": `${i * 0.12}s`,
                  }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Skills() {
  const [activeId, setActiveId] = useState("frontend");
  const [barVisible, setBarVisible] = useState(true);
  const sectionRef = useRef();

  const active = categoryConfig.find((c) => c.id === activeId);

  const handleCategoryClick = (id) => {
    setBarVisible(false);
    setActiveId(id);
    setTimeout(() => setBarVisible(true), 50);
  };

  return (
    <section id="skills" ref={sectionRef} className="section-container section-gradient-purple relative overflow-hidden">
      <div className="nebula-blob w-96 h-96 bg-purple-700 -bottom-20 -left-20" style={{ animationDelay: "0s" }} />
      <div className="nebula-blob w-60 h-60 bg-cyan-600 top-10 right-10" style={{ animationDelay: "3s" }} />
      <div className="nebula-blob w-48 h-48 bg-pink-700 top-1/3 left-1/3 opacity-20" style={{ animationDelay: "6s" }} />

      <div className="max-w-7xl mx-auto w-full space-y-12">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-3xl">🛰️</span>
            <span className="text-space-purple/80 font-orbitron text-sm tracking-widest uppercase">Skill Constellation</span>
          </div>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white">
            My <span style={{ color: "#7c3aed" }}>Skills</span>
          </h2>
          <p className="text-space-text/60 font-inter mt-4 max-w-lg mx-auto">
            Technologies in my arsenal — each node is a mastered skill orbiting the core.
          </p>
          <div className="h-1 w-24 mt-4 mx-auto rounded-full bg-gradient-to-r from-space-purple to-space-cyan" />
        </motion.div>

        {/* ── Main Grid ── */}
        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* Left — Category sidebar + 3D orbit */}
          <div className="lg:col-span-2 space-y-4">
            {/* 3D Orbit */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="h-[240px] relative rounded-2xl overflow-hidden"
              style={{ background: "rgba(124,58,237,0.04)", border: "1px solid rgba(124,58,237,0.15)" }}
            >
              <LazyCanvas
                camera={{ position: [0, 4, 12], fov: 55 }}
                style={{ width: "100%", height: "100%" }}
              >
                <ambientLight intensity={0.4} />
                <OrbitRings />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
              </LazyCanvas>
              <div className="absolute bottom-3 left-0 right-0 text-center pointer-events-none">
                <span className="text-xs font-orbitron text-space-purple/50 tracking-widest uppercase">Orbiting Satellites</span>
              </div>
            </motion.div>

            {/* Category cards */}
            <div className="space-y-2.5">
              {categoryConfig.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <CategoryCard
                    cat={cat}
                    isActive={activeId === cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Skill detail panel */}
          <div className="lg:col-span-3 space-y-6">
            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                  className="glass-dark rounded-3xl border overflow-hidden"
                  style={{ borderColor: `${active.color}30` }}
                >
                  {/* Panel header */}
                  <div
                    className="p-6 flex items-center gap-4"
                    style={{ background: `linear-gradient(135deg, ${active.color}12, transparent)`, borderBottom: `1px solid ${active.color}20` }}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                      style={{ background: `${active.color}20`, border: `1px solid ${active.color}50`, boxShadow: `0 0 20px ${active.color}30` }}
                    >
                      {active.icon}
                    </div>
                    <div>
                      <h3 className="font-orbitron text-xl font-bold text-white">{active.label}</h3>
                      <p className="text-sm font-inter mt-0.5" style={{ color: `${active.color}` }}>{active.desc}</p>
                    </div>
                    <div className="ml-auto hidden sm:flex gap-2">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: active.color, animationDelay: `${i * 0.3}s` }} />
                      ))}
                    </div>
                  </div>

                  {/* Progress bars */}
                  <div className="p-6">
                    <p className="text-xs font-orbitron tracking-widest uppercase mb-5" style={{ color: `${active.color}70` }}>
                      Proficiency Levels
                    </p>
                    <SkillProgressBars cat={active} visible={barVisible} />
                  </div>

                  {/* Skill node constellation */}
                  <div className="px-6 pb-6">
                    <p className="text-xs font-orbitron tracking-widest uppercase mb-5" style={{ color: `${active.color}70` }}>
                      Skill Nodes
                    </p>
                    <div className="flex flex-wrap gap-4 justify-start">
                      {active.items.map((skill, i) => (
                        <SkillNode key={skill} skill={skill} color={active.color} index={i} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Technologies", value: "20+", color: "#06b6d4", icon: "🛠️" },
                { label: "Projects Built", value: "3+",  color: "#7c3aed", icon: "🚀" },
                { label: "Certifications", value: "5",   color: "#f59e0b", icon: "🏆" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-5 text-center border relative overflow-hidden group"
                  style={{ borderColor: `${stat.color}25` }}
                  whileHover={{ y: -4 }}
                >
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{ background: `${stat.color}08` }}
                  />
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="font-orbitron text-2xl font-black" style={{ color: stat.color }}>{stat.value}</div>
                  <div className="text-space-text/50 text-xs font-inter mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
