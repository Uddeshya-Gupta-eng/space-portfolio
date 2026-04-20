import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Moon() {
  const moonRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.002;
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.03;
      glowRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={[0, -1, 0]}>
      {/* Outer glow halo */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[4.5, 32, 32]} />
        <meshStandardMaterial
          color="#7c3aed"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Mid glow */}
      <mesh>
        <sphereGeometry args={[3.8, 32, 32]} />
        <meshStandardMaterial
          color="#a78bfa"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Moon sphere */}
      <mesh ref={moonRef} castShadow>
        <sphereGeometry args={[3, 64, 64]} />
        <meshStandardMaterial
          color="#c8c8d4"
          roughness={0.9}
          metalness={0.1}
          emissive="#3d3d50"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Crater details */}
      {[
        { pos: [1.2, 0.8, 2.6], size: 0.35 },
        { pos: [-1.5, -0.5, 2.5], size: 0.25 },
        { pos: [0.5, -1.5, 2.7], size: 0.2 },
        { pos: [-0.4, 1.2, 2.8], size: 0.15 },
        { pos: [2.0, 0.2, 2.0], size: 0.3 },
        { pos: [-2.1, 0.8, 1.8], size: 0.22 },
      ].map((crater, i) => (
        <mesh key={i} position={crater.pos}>
          <sphereGeometry args={[crater.size, 16, 16]} />
          <meshStandardMaterial
            color="#9090a0"
            roughness={1}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}

      {/* Ambient light for moon surface */}
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-3, 2, 4]} intensity={0.5} color="#a78bfa" />
    </group>
  );
}
