import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A single spaceship built entirely from Three.js geometry primitives.
 * orbitRadius / orbitSpeed / tilt / scale let each instance be unique.
 */
function Spaceship({ orbitRadius = 6, orbitSpeed = 0.18, tilt = 0, scale = 1, initialAngle = 0 }) {
  const groupRef = useRef();
  const engineL = useRef();
  const engineR = useRef();
  const angle = useRef(initialAngle);

  useFrame((state, delta) => {
    angle.current += orbitSpeed * delta;

    if (groupRef.current) {
      // Orbit path
      groupRef.current.position.x = Math.cos(angle.current) * orbitRadius;
      groupRef.current.position.z = Math.sin(angle.current) * orbitRadius;
      groupRef.current.position.y = Math.sin(angle.current * 0.5 + tilt) * 1.5;

      // Always face direction of travel
      groupRef.current.rotation.y = -angle.current + Math.PI / 2;
      groupRef.current.rotation.z = Math.sin(angle.current) * 0.15; // gentle banking
    }

    // Engine glow pulse
    const pulse = 0.6 + Math.abs(Math.sin(state.clock.elapsedTime * 8)) * 0.4;
    if (engineL.current) engineL.current.material.emissiveIntensity = pulse * 3;
    if (engineR.current) engineR.current.material.emissiveIntensity = pulse * 3;
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* ── Fuselage (main body) ── */}
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[0.12, 0.7, 8, 12]} />
        <meshStandardMaterial color="#4a5568" metalness={0.9} roughness={0.15} emissive="#1a202c" emissiveIntensity={0.3} />
      </mesh>

      {/* Nose cone */}
      <mesh position={[0, 0, -0.55]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.12, 0.35, 8]} />
        <meshStandardMaterial color="#718096" metalness={0.95} roughness={0.1} emissive="#2d3748" emissiveIntensity={0.2} />
      </mesh>

      {/* Cockpit dome */}
      <mesh position={[0, 0.09, -0.1]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#06b6d4" metalness={0.3} roughness={0.1} emissive="#06b6d4" emissiveIntensity={0.8} transparent opacity={0.85} />
      </mesh>

      {/* ── Wings ── */}
      {/* Left wing */}
      <mesh position={[-0.38, -0.04, 0.1]} rotation={[0, 0, Math.PI / 12]}>
        <boxGeometry args={[0.55, 0.04, 0.28]} />
        <meshStandardMaterial color="#2d3748" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Right wing */}
      <mesh position={[0.38, -0.04, 0.1]} rotation={[0, 0, -Math.PI / 12]}>
        <boxGeometry args={[0.55, 0.04, 0.28]} />
        <meshStandardMaterial color="#2d3748" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Wing accent stripes */}
      <mesh position={[-0.38, -0.01, 0.08]}>
        <boxGeometry args={[0.4, 0.01, 0.06]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[0.38, -0.01, 0.08]}>
        <boxGeometry args={[0.4, 0.01, 0.06]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.5} />
      </mesh>

      {/* ── Tail fins ── */}
      <mesh position={[-0.08, 0.1, 0.35]} rotation={[0, 0, Math.PI / 6]}>
        <boxGeometry args={[0.04, 0.22, 0.18]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.08, 0.1, 0.35]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[0.04, 0.22, 0.18]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* ── Engines ── */}
      <mesh position={[-0.22, -0.04, 0.42]}>
        <cylinderGeometry args={[0.055, 0.07, 0.18, 10]} />
        <meshStandardMaterial color="#718096" metalness={1} roughness={0.1} />
      </mesh>
      <mesh position={[0.22, -0.04, 0.42]}>
        <cylinderGeometry args={[0.055, 0.07, 0.18, 10]} />
        <meshStandardMaterial color="#718096" metalness={1} roughness={0.1} />
      </mesh>

      {/* Engine exhaust glow */}
      <mesh ref={engineL} position={[-0.22, -0.04, 0.56]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={3} transparent opacity={0.9} />
      </mesh>
      <mesh ref={engineR} position={[0.22, -0.04, 0.56]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={3} transparent opacity={0.9} />
      </mesh>

      {/* Engine point lights */}
      <pointLight position={[-0.22, -0.04, 0.62]} intensity={0.6} color="#7c3aed" distance={1.2} />
      <pointLight position={[0.22, -0.04, 0.62]} intensity={0.6} color="#7c3aed" distance={1.2} />
    </group>
  );
}

/**
 * Scene with multiple spaceships on different orbits.
 * Import this into any Canvas.
 */
export default function Spaceships({ count = 2 }) {
  const configs = [
    { orbitRadius: 7,   orbitSpeed: 0.22, tilt: 0.4,  scale: 0.9,  initialAngle: 0 },
    { orbitRadius: 5.5, orbitSpeed: -0.16, tilt: -0.6, scale: 0.7,  initialAngle: Math.PI },
    { orbitRadius: 9,   orbitSpeed: 0.13, tilt: 0.8,  scale: 1.1,  initialAngle: Math.PI / 2 },
  ];

  return (
    <>
      {configs.slice(0, count).map((cfg, i) => (
        <Spaceship key={i} {...cfg} />
      ))}
    </>
  );
}
