import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function EarthPlanet() {
  const earthRef = useRef();
  const atmosphereRef = useRef();
  const cloudsRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (earthRef.current) earthRef.current.rotation.y += 0.0025;
    if (cloudsRef.current) cloudsRef.current.rotation.y += 0.004;
    if (glowRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.015;
      glowRef.current.scale.setScalar(pulse);
    }
  });

  // Continent patch data — more detailed shapes for realism
  const continents = [
    // North America
    { pos: [-1.4, 0.9, 1.9],  scl: [0.95, 0.65, 0.12], color: "#2d6a4f" },
    { pos: [-1.8, 0.4, 1.6],  scl: [0.7,  0.5,  0.12], color: "#40916c" },
    { pos: [-1.6, 0.0, 1.8],  scl: [0.55, 0.4,  0.10], color: "#2d6a4f" },
    // South America
    { pos: [-1.0, -0.7, 1.9], scl: [0.5,  0.75, 0.10], color: "#52b788" },
    { pos: [-1.1, -1.2, 1.7], scl: [0.4,  0.5,  0.10], color: "#40916c" },
    // Europe
    { pos: [0.15, 1.1,  2.1], scl: [0.5,  0.4,  0.10], color: "#2d6a4f" },
    { pos: [0.4,  0.9,  2.1], scl: [0.35, 0.3,  0.10], color: "#40916c" },
    // Africa
    { pos: [0.3,  0.3,  2.1], scl: [0.55, 0.55, 0.10], color: "#52b788" },
    { pos: [0.25,-0.4,  2.1], scl: [0.45, 0.55, 0.10], color: "#40916c" },
    { pos: [0.2, -0.9,  2.0], scl: [0.3,  0.35, 0.10], color: "#2d6a4f" },
    // Asia
    { pos: [1.0,  0.9,  1.8], scl: [1.1,  0.65, 0.12], color: "#40916c" },
    { pos: [1.5,  0.5,  1.5], scl: [0.7,  0.6,  0.12], color: "#2d6a4f" },
    { pos: [1.2,  0.1,  1.9], scl: [0.8,  0.45, 0.10], color: "#52b788" },
    // India subcontinent
    { pos: [0.9, -0.05, 2.1], scl: [0.22, 0.35, 0.08], color: "#74c69d" },
    // Australia
    { pos: [1.5, -0.9,  1.5], scl: [0.5,  0.4,  0.10], color: "#40916c" },
    // Greenland / arctic
    { pos: [-0.6, 1.6,  1.5], scl: [0.3,  0.25, 0.08], color: "#b7e4c7" },
    // Antarctica
    { pos: [0.0, -2.0,  1.2], scl: [0.9,  0.3,  0.08], color: "#d8f3dc" },
  ];

  // Ocean colour — richer deep blue
  const oceanColor = "#0a3d6b";
  const oceanEmissive = "#051f3a";

  return (
    <group>
      {/* Outer space glow halo */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[2.75, 32, 32]} />
        <meshStandardMaterial
          color="#4fc3f7"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Atmosphere layer — thin cyan rim */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[2.42, 48, 48]} />
        <meshStandardMaterial
          color="#29b6f6"
          transparent
          opacity={0.09}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Earth sphere — deep ocean blue */}
      <mesh ref={earthRef} castShadow receiveShadow>
        <sphereGeometry args={[2.2, 64, 64]} />
        <meshStandardMaterial
          color={oceanColor}
          roughness={0.75}
          metalness={0.05}
          emissive={oceanEmissive}
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Continent patches rendered on top of Earth */}
      {continents.map((c, i) => (
        <mesh key={i} position={c.pos} scale={c.scl} renderOrder={1}>
          <sphereGeometry args={[0.52, 12, 12]} />
          <meshStandardMaterial
            color={c.color}
            roughness={0.95}
            metalness={0.0}
            transparent
            opacity={0.92}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Cloud layer */}
      <mesh ref={cloudsRef} renderOrder={2}>
        <sphereGeometry args={[2.26, 48, 48]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.14}
          roughness={1}
          depthWrite={false}
        />
      </mesh>

      {/* India glow dot */}
      <mesh position={[0.9, -0.05, 2.19]} renderOrder={3}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={3}
        />
      </mesh>
      {/* City lights glow — subtle warm spots on night side */}
      {[[-1.5, 0.7, 1.7], [0.25, 1.05, 2.0], [1.1, 0.85, 1.95]].map((p, i) => (
        <mesh key={`city-${i}`} position={p}>
          <sphereGeometry args={[0.03, 6, 6]} />
          <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={2.5} />
        </mesh>
      ))}

      {/* Main sunlight — bright warm directional */}
      <directionalLight
        position={[6, 3, 6]}
        intensity={2.8}
        color="#fff8f0"
        castShadow
      />
      {/* Soft fill from opposite side */}
      <pointLight position={[-4, -2, -4]} intensity={0.35} color="#1a237e" />
      {/* Rim glow (atmosphere scatter effect) */}
      <pointLight position={[0, 0, 6]} intensity={0.5} color="#4fc3f7" />
    </group>
  );
}
