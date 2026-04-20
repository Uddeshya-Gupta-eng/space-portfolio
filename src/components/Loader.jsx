import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(() => setShow(false), 600);
          return 100;
        }
        return p + Math.random() * 12;
      });
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#020010" }}
        >
          {/* Stars background */}
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 80 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: Math.random() * 2 + 1 + "px",
                  height: Math.random() * 2 + 1 + "px",
                  top: Math.random() * 100 + "%",
                  left: Math.random() * 100 + "%",
                  opacity: Math.random() * 0.7 + 0.3,
                  animation: `twinkleAnim ${Math.random() * 3 + 2}s ease-in-out infinite`,
                  animationDelay: Math.random() * 3 + "s",
                }}
              />
            ))}
          </div>

          {/* Nebula blobs */}
          <div className="nebula-blob w-80 h-80 bg-purple-700 top-0 left-0" />
          <div className="nebula-blob w-60 h-60 bg-cyan-600 bottom-0 right-0" style={{ animationDelay: "3s" }} />

          {/* Loader content */}
          <div className="relative text-center space-y-8 z-10">
            {/* Rings animation */}
            <div className="relative w-32 h-32 mx-auto">
              <div className="absolute inset-0 rounded-full border-2 border-space-purple/20 animate-spin" style={{ animationDuration: "3s" }} />
              <div className="absolute inset-2 rounded-full border-2 border-t-space-purple border-r-space-cyan animate-spin" style={{ animationDuration: "1.5s" }} />
              <div className="absolute inset-5 rounded-full border-2 border-b-space-cyan animate-spin" style={{ animationDuration: "2s", animationDirection: "reverse" }} />
              <div className="absolute inset-0 flex items-center justify-center text-4xl">
                🚀
              </div>
            </div>

            {/* Title */}
            <div>
              <p className="font-orbitron text-2xl font-bold text-white tracking-wider">
                UDDESHYA GUPTA
              </p>
              <p className="text-space-cyan/60 text-xs font-orbitron tracking-widest uppercase mt-1">
                Initiating Space Launch Sequence
              </p>
            </div>

            {/* Progress bar */}
            <div className="w-64 mx-auto">
              <div className="flex justify-between text-xs font-orbitron text-space-text/40 mb-2">
                <span>Loading universe...</span>
                <span>{Math.min(Math.round(progress), 100)}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
            </div>

            {/* Status messages */}
            <div className="text-space-text/30 text-xs font-inter">
              {progress < 30 && "🌌 Mapping the galaxy..."}
              {progress >= 30 && progress < 60 && "🛸 Calibrating thrusters..."}
              {progress >= 60 && progress < 90 && "🌙 Approaching lunar orbit..."}
              {progress >= 90 && "🚀 Preparing for landing..."}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
