import { useEffect, useRef, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";

/**
 * Mounts the Canvas only when the element enters the viewport.
 * This prevents off-screen WebGL contexts from consuming GPU resources.
 */
export default function LazyCanvas({ children, camera, style, className, ...props }) {
  const containerRef = useRef();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect(); // mount once, never unmount
        }
      },
      { rootMargin: "200px" }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} style={style} className={className}>
      {mounted && (
        <Canvas
          camera={camera}
          gl={{ antialias: false, powerPreference: "high-performance" }}
          dpr={[1, 1.5]} // cap pixel ratio for performance
          {...props}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      )}
    </div>
  );
}
