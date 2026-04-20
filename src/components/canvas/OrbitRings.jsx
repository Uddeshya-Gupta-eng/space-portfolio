import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function OrbitRing({ radius, speed, color, satelliteColor, tilt = 0 }) {
  const groupRef = useRef();
  const satelliteRef = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    angle.current += speed * delta;
    if (satelliteRef.current) {
      satelliteRef.current.position.x = Math.cos(angle.current) * radius;
      satelliteRef.current.position.z = Math.sin(angle.current) * radius;
      satelliteRef.current.rotation.y += 0.05;
    }
  });

  // Build ring geometry
  const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, 2 * Math.PI, false, 0);
  const points = curve.getPoints(80).map((p) => new THREE.Vector3(p.x, 0, p.y));
  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  return (
    <group ref={groupRef} rotation={[tilt, 0, 0]}>
      {/* Ring line */}
      <line geometry={geometry}>
        <lineBasicMaterial color={color} transparent opacity={0.3} />
      </line>

      {/* Satellite */}
      <mesh ref={satelliteRef}>
        <boxGeometry args={[0.18, 0.08, 0.3]} />
        <meshStandardMaterial
          color={satelliteColor}
          emissive={satelliteColor}
          emissiveIntensity={1.5}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Solar Panel wing L */}
      <mesh ref={satelliteRef}>
        <boxGeometry args={[0.5, 0.02, 0.12]} />
        <meshStandardMaterial color="#1e40af" emissive="#3b82f6" emissiveIntensity={0.5} metalness={1} />
      </mesh>
    </group>
  );
}

export default function OrbitRings() {
  const rings = [
    { radius: 2.5, speed: 1.2, color: "#06b6d4", satelliteColor: "#06b6d4", tilt: Math.PI / 8 },
    { radius: 3.5, speed: 0.8, color: "#7c3aed", satelliteColor: "#a78bfa", tilt: -Math.PI / 6 },
    { radius: 4.5, speed: 0.5, color: "#f59e0b", satelliteColor: "#fde68a", tilt: Math.PI / 4 },
    { radius: 5.5, speed: 0.3, color: "#ec4899", satelliteColor: "#f9a8d4", tilt: -Math.PI / 12 },
  ];

  return (
    <group>
      {/* Core star */}
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={1.5}
          roughness={0.2}
        />
      </mesh>
      {/* Core glow */}
      <mesh>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial
          color="#f59e0b"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>

      <pointLight intensity={3} color="#f59e0b" distance={20} />

      {rings.map((ring, i) => (
        <OrbitRing key={i} {...ring} />
      ))}
    </group>
  );
}
