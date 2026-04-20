import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function GalaxyParticles() {
  const galaxyRef = useRef();
  const coreRef = useRef();
  const dustRef = useRef();

  const { positions, colors, sizes } = useMemo(() => {
    const count = 2200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const arms = 4;
    const armSpread = 0.38;
    const heightSpread = 0.22;

    // Star color palette — realistic stellar spectrum
    const starColors = {
      core:    new THREE.Color("#fff8e7"), // hot white-yellow core
      inner:   new THREE.Color("#fde68a"), // warm yellow mid
      mid:     new THREE.Color("#c4b5fd"), // purple/violet
      outer:   new THREE.Color("#818cf8"), // indigo outer
      scatter: new THREE.Color("#e0f2fe"), // cool blue-white scatter
      red:     new THREE.Color("#fca5a5"), // red giants
    };

    for (let i = 0; i < count; i++) {
      const armIndex = i % arms;
      const progress = (i / count); // 0→1
      const radius = Math.pow(Math.random(), 0.55) * 7.5; // bias toward center
      const armAngle = (armIndex / arms) * Math.PI * 2;
      const spinAngle = radius * 0.55; // spiral tightness
      const jitter = (1 - Math.exp(-radius * 0.3)) * armSpread;

      const x = Math.cos(armAngle + spinAngle) * radius + (Math.random() - 0.5) * jitter;
      const y = (Math.random() - 0.5) * heightSpread * Math.exp(-radius * 0.15);
      const z = Math.sin(armAngle + spinAngle) * radius + (Math.random() - 0.5) * jitter;

      positions[i * 3]     = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Colour based on distance from center
      let col;
      if (radius < 0.8) {
        col = starColors.core;
        sizes[i] = 1.6 + Math.random() * 1.2;
      } else if (radius < 2.0) {
        col = starColors.core.clone().lerp(starColors.inner, (radius - 0.8) / 1.2);
        sizes[i] = 0.9 + Math.random() * 0.8;
      } else if (radius < 3.5) {
        col = starColors.inner.clone().lerp(starColors.mid, (radius - 2.0) / 1.5);
        sizes[i] = 0.5 + Math.random() * 0.5;
      } else if (radius < 5.5) {
        col = starColors.mid.clone().lerp(starColors.outer, (radius - 3.5) / 2.0);
        sizes[i] = 0.3 + Math.random() * 0.4;
        // Sprinkle red giants
        if (Math.random() < 0.06) { col = starColors.red; sizes[i] = 1.1; }
      } else {
        col = starColors.scatter;
        sizes[i] = 0.2 + Math.random() * 0.3;
        if (Math.random() < 0.04) { col = starColors.red; sizes[i] = 0.9; }
      }

      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    return { positions, colors, sizes };
  }, []);

  // Core glow particles (hot dense center)
  const coreData = useMemo(() => {
    const count = 350;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const coreCol = new THREE.Color("#fff5c0");
    const innerCol = new THREE.Color("#fde68a");

    for (let i = 0; i < count; i++) {
      const r = Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * 0.3;
      positions[i * 3]     = Math.cos(theta) * r;
      positions[i * 3 + 1] = phi;
      positions[i * 3 + 2] = Math.sin(theta) * r;

      const col = coreCol.clone().lerp(innerCol, r / 1.2);
      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
      sizes[i] = 1.5 + Math.random() * 2.5;
    }
    return { positions, colors, sizes };
  }, []);

  // Nebula dust cloud
  const dustData = useMemo(() => {
    const count = 400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const dustColors = [
      new THREE.Color("#4c1d95"),
      new THREE.Color("#1e3a5f"),
      new THREE.Color("#2d1b69"),
      new THREE.Color("#5b21b6"),
    ];

    for (let i = 0; i < count; i++) {
      const r = 1.5 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3]     = Math.cos(theta) * r + (Math.random() - 0.5) * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
      positions[i * 3 + 2] = Math.sin(theta) * r + (Math.random() - 0.5) * 2;

      const col = dustColors[Math.floor(Math.random() * dustColors.length)];
      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
      sizes[i] = 4 + Math.random() * 8;
    }
    return { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (galaxyRef.current) galaxyRef.current.rotation.y = t * 0.035;
    if (coreRef.current)   coreRef.current.rotation.y   = t * 0.05;
    if (dustRef.current)   dustRef.current.rotation.y   = t * 0.02;
  });

  return (
    <group rotation={[-Math.PI / 7, 0, 0]}>
      {/* Nebula dust (large soft blobs behind stars) */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustData.positions, 3]} />
          <bufferAttribute attach="attributes-color"    args={[dustData.colors, 3]} />
          <bufferAttribute attach="attributes-size"     args={[dustData.sizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.35}
          vertexColors
          transparent
          opacity={0.18}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Main spiral arms */}
      <points ref={galaxyRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
          <bufferAttribute attach="attributes-size"     args={[sizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          vertexColors
          transparent
          opacity={0.92}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Bright dense core */}
      <points ref={coreRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[coreData.positions, 3]} />
          <bufferAttribute attach="attributes-color"    args={[coreData.colors, 3]} />
          <bufferAttribute attach="attributes-size"     args={[coreData.sizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          vertexColors
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Core bloom point light */}
      <pointLight position={[0, 0, 0]} intensity={1.2} color="#fff8e7" distance={4} />
    </group>
  );
}
