import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function SpaceStation() {
  const stationRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    if (stationRef.current) {
      stationRef.current.rotation.y += 0.003;
      stationRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.01;
    }
  });

  return (
    <group ref={stationRef}>
      {/* Main hub */}
      <mesh>
        <cylinderGeometry args={[0.4, 0.4, 1.2, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.1} emissive="#1e293b" emissiveIntensity={0.3} />
      </mesh>

      {/* Top dome */}
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} emissive="#0f172a" emissiveIntensity={0.2} />
      </mesh>

      {/* Bottom dome */}
      <mesh position={[0, -0.8, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Rotating ring */}
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.12, 8, 32]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Ring lights */}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[
            Math.cos((i / 4) * Math.PI * 2) * 1.5,
            0,
            Math.sin((i / 4) * Math.PI * 2) * 1.5,
          ]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={3} />
          </mesh>
        ))}
      </group>

      {/* Solar panels */}
      {[[-1, 0], [1, 0]].map(([x, z], i) => (
        <group key={i} position={[x * 2.2, 0, z]}>
          <mesh>
            <boxGeometry args={[1.6, 0.05, 0.6]} />
            <meshStandardMaterial color="#1e40af" metalness={0.6} roughness={0.3} emissive="#1d4ed8" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}

      {/* Antenna */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 6]} />
        <meshStandardMaterial color="#94a3b8" metalness={1} roughness={0} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={2} />
      </mesh>

      {/* Glow */}
      <pointLight intensity={2} color="#06b6d4" distance={6} />
    </group>
  );
}
