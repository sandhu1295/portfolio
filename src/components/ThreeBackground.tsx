"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Sphere, Stars } from "@react-three/drei";

function Orb() {
  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={2}>
      <Sphere args={[1.1, 64, 64]} position={[2, 0, -2]}>
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={3}
          roughness={0.2}
          metalness={1}
        />
      </Sphere>
    </Float>
  );
}

export default function ThreeBackground() {
  return (
   <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
  camera={{ position: [0, 0, 8] }}
  gl={{ alpha: true }}
>
        

        <ambientLight intensity={2} />
        <pointLight position={[5, 5, 5]} intensity={8} />

        <Stars
          radius={100}
          depth={50}
          count={3000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        <Orb />
      </Canvas>
    </div>
  );
}