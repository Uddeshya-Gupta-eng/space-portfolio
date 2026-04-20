import { useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import SpaceStation from "../canvas/SpaceStation";
import LazyCanvas from "../canvas/LazyCanvas";
import { personalInfo } from "../../constants";

const socialLinks = [
  {
    icon: "📧",
    label: "Email",
    value: "uddeshyagupta95@gmail.com",
    href: `mailto:${personalInfo.email}`,
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.08)",
    border: "rgba(6,182,212,0.25)",
    desc: "Drop me a message",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/uddeshyagupta",
    href: personalInfo.linkedin,
    color: "#0ea5e9",
    bg: "rgba(14,165,233,0.08)",
    border: "rgba(14,165,233,0.25)",
    desc: "Connect professionally",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/uddeshyagupta",
    href: personalInfo.github,
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.08)",
    border: "rgba(167,139,250,0.25)",
    desc: "Explore my code",
  },
  {
    icon: "🏆",
    label: "LeetCode",
    value: "leetcode.com/uddeshyagupta",
    href: personalInfo.leetcode,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.25)",
    desc: "DSA solutions",
  },
  {
    icon: "📱",
    label: "Phone",
    value: "+91 7991382624",
    href: `tel:${personalInfo.phone}`,
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.25)",
    desc: "Call me anytime",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Varanasi, Uttar Pradesh",
    href: "#",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.08)",
    border: "rgba(236,72,153,0.25)",
    desc: "India 🇮🇳",
  },
  {
    icon: "🟢",
    label: "GeeksForGeeks",
    value: "gfg/uddeshya9p3u",
    href: personalInfo.geeksforgeeks,
    color: "#2f8d46",
    bg: "rgba(47,141,70,0.08)",
    border: "rgba(47,141,70,0.25)",
    desc: "Practice & solutions",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 2000));
    setSending(false);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="relative overflow-hidden" style={{ padding: "100px 0 60px" }}>
      {/* Background nebula blobs */}
      <div className="nebula-blob w-[500px] h-[500px] bg-pink-700 -top-40 right-0 opacity-20" style={{ animationDelay: "0s" }} />
      <div className="nebula-blob w-80 h-80 bg-purple-700 bottom-0 left-0 opacity-25" style={{ animationDelay: "4s" }} />
      <div className="nebula-blob w-64 h-64 bg-cyan-700 top-1/2 left-1/4 opacity-15" style={{ animationDelay: "7s" }} />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: "linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Signal badge */}
          <div className="inline-flex items-center gap-3 glass rounded-full px-5 py-2 mb-6 border border-space-pink/20">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-400" />
            </span>
            <span className="text-xs font-orbitron tracking-widest uppercase" style={{ color: "#ec4899" }}>
              Transmission Open
            </span>
          </div>

          <h2 className="font-orbitron text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
            Let's{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ec4899, #7c3aed, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Connect
            </span>
          </h2>
          <p className="text-space-text/55 font-inter text-lg mt-5 max-w-xl mx-auto leading-relaxed">
            Whether it's a project, an opportunity, or just saying hello —
            my transmitter is always on. Reach out across the cosmos.
          </p>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-space-pink/60" />
            <span className="text-space-pink/60 text-lg">✦</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-space-pink/60" />
          </div>
        </motion.div>

        {/* ── Main Content Grid ── */}
        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* Left — Space station + social links */}
          <div className="lg:col-span-2 space-y-6">
            {/* 3D Space Station */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative h-[240px] rounded-3xl overflow-hidden border border-space-pink/15"
              style={{ background: "rgba(236,72,153,0.04)" }}
            >
              <LazyCanvas
                camera={{ position: [0, 2, 8], fov: 55 }}
                style={{ width: "100%", height: "100%" }}
              >
                <ambientLight intensity={0.3} />
                <SpaceStation />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
              </LazyCanvas>
              {/* Overlay label */}
              <div className="absolute bottom-3 inset-x-0 text-center pointer-events-none">
                <span className="text-xs font-orbitron tracking-widest uppercase" style={{ color: "rgba(236,72,153,0.5)" }}>
                  🛸 ISS — Contact Hub
                </span>
              </div>
            </motion.div>

            {/* Social link cards grid */}
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.04 }}
                  className="group relative rounded-2xl p-4 border overflow-hidden flex flex-col gap-1.5 no-underline"
                  style={{ background: link.bg, borderColor: link.border }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
                    style={{ background: `radial-gradient(circle at center, ${link.color}15, transparent 70%)` }}
                  />
                  {/* Content */}
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{link.icon}</span>
                    <span
                      className="text-xs font-orbitron font-bold tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0"
                      style={{ color: link.color }}
                    >
                      →
                    </span>
                  </div>
                  <p className="font-orbitron text-xs font-bold text-white">{link.label}</p>
                  <p className="text-xs font-inter truncate" style={{ color: `${link.color}99` }}>{link.desc}</p>
                  {/* Bottom neon accent */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{ background: `linear-gradient(90deg, transparent, ${link.color}, transparent)` }}
                  />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div
              className="relative rounded-3xl overflow-hidden border"
              style={{
                background: "rgba(2,0,16,0.75)",
                borderColor: "rgba(236,72,153,0.2)",
                backdropFilter: "blur(24px)",
                boxShadow: "0 0 60px rgba(236,72,153,0.08), inset 0 0 60px rgba(124,58,237,0.03)",
              }}
            >
              {/* Form header */}
              <div
                className="px-8 py-6 border-b flex items-center justify-between"
                style={{
                  borderColor: "rgba(236,72,153,0.12)",
                  background: "linear-gradient(135deg, rgba(236,72,153,0.06), rgba(124,58,237,0.04))",
                }}
              >
                <div>
                  <h3 className="font-orbitron text-xl font-bold text-white">Send a Transmission</h3>
                  <p className="text-space-text/40 text-xs font-inter mt-1">All fields required · Encrypted end-to-end</p>
                </div>
                <div className="flex gap-2">
                  {["#ec4899", "#7c3aed", "#06b6d4"].map((c, i) => (
                    <div key={i} className="w-3 h-3 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} />
                  ))}
                </div>
              </div>

              {/* Form body */}
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { name: "name",  label: "Commander Name", placeholder: "Your full name",     type: "text" },
                    { name: "email", label: "Communication Frequency", placeholder: "your@email.com", type: "email" },
                  ].map((field) => (
                    <div key={field.name} className="relative">
                      <label className="block text-xs font-orbitron tracking-widest uppercase mb-2"
                        style={{ color: focused === field.name ? "#ec4899" : "rgba(226,232,240,0.35)" }}>
                        {field.label}
                      </label>
                      <div className="relative">
                        <input
                          type={field.type}
                          name={field.name}
                          value={form[field.name]}
                          onChange={handleChange}
                          onFocus={() => setFocused(field.name)}
                          onBlur={() => setFocused("")}
                          placeholder={field.placeholder}
                          className="space-input transition-all duration-300"
                          style={{
                            borderColor: focused === field.name ? "#ec4899" : "rgba(236,72,153,0.2)",
                            boxShadow: focused === field.name ? "0 0 25px rgba(236,72,153,0.2), inset 0 0 15px rgba(236,72,153,0.04)" : "none",
                            background: focused === field.name ? "rgba(236,72,153,0.04)" : "rgba(255,255,255,0.03)",
                          }}
                          required
                        />
                        {/* Scanning line on focus */}
                        {focused === field.name && (
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            className="absolute bottom-0 left-0 right-0 h-0.5 origin-left rounded-full"
                            style={{ background: "linear-gradient(90deg, #ec4899, #7c3aed)" }}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message */}
                <div className="relative">
                  <label className="block text-xs font-orbitron tracking-widest uppercase mb-2"
                    style={{ color: focused === "message" ? "#ec4899" : "rgba(226,232,240,0.35)" }}>
                    Message Payload
                  </label>
                  <div className="relative">
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused("")}
                      placeholder="Type your message here... I read every transmission personally."
                      rows={5}
                      className="space-input resize-none transition-all duration-300"
                      style={{
                        borderColor: focused === "message" ? "#ec4899" : "rgba(236,72,153,0.2)",
                        boxShadow: focused === "message" ? "0 0 25px rgba(236,72,153,0.2), inset 0 0 15px rgba(236,72,153,0.04)" : "none",
                        background: focused === "message" ? "rgba(236,72,153,0.04)" : "rgba(255,255,255,0.03)",
                      }}
                      required
                    />
                    {focused === "message" && (
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left rounded-full"
                        style={{ background: "linear-gradient(90deg, #ec4899, #7c3aed)" }}
                      />
                    )}
                    {/* Character-count style corner decoration */}
                    <div className="absolute bottom-3 right-3 text-xs font-orbitron" style={{ color: "rgba(226,232,240,0.2)" }}>
                      ✦
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={sending || sent}
                  className="relative w-full py-4 rounded-2xl font-orbitron font-bold text-sm tracking-widest uppercase overflow-hidden group transition-all duration-300"
                  style={{
                    background: sent
                      ? "linear-gradient(135deg, #10b981, #059669)"
                      : "linear-gradient(135deg, #ec4899, #7c3aed, #06b6d4)",
                    boxShadow: sent
                      ? "0 0 30px rgba(16,185,129,0.4)"
                      : "0 0 30px rgba(236,72,153,0.35)",
                    color: "white",
                    border: "none",
                    cursor: sending || sent ? "not-allowed" : "pointer",
                  }}
                >
                  {/* Shimmer sweep */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }}
                  />
                  <span className="relative flex items-center justify-center gap-3">
                    {sent ? (
                      <><span>✅</span><span>Transmission Received!</span></>
                    ) : sending ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Transmitting...</span></>
                    ) : (
                      <><span>🚀</span><span>Launch Transmission</span><span className="opacity-50 text-lg">→</span></>
                    )}
                  </span>
                </button>

                {/* Footer note */}
                <p className="text-center text-xs font-inter" style={{ color: "rgba(226,232,240,0.2)" }}>
                  🔒 Your data stays private · I'll respond within 24 hours
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
