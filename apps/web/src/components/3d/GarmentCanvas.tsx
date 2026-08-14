"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stage, Float } from "@react-three/drei";
import * as THREE from "three";

interface GarmentMeshProps {
  color: string;
  roughness: number;
  metalness: number;
  wireframe: boolean;
  autoRotate: boolean;
}

function GarmentMesh({ color, roughness, metalness, wireframe, autoRotate }: GarmentMeshProps) {
  const meshRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Upper Garment Torso */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.7, 0.8, 1.4, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={roughness}
          metalness={metalness}
          wireframe={wireframe}
        />
      </mesh>

      {/* Left Sleeve */}
      <mesh position={[-0.95, 0.6, 0]} rotation={[0, 0, 0.4]}>
        <cylinderGeometry args={[0.22, 0.28, 1.0, 24]} />
        <meshStandardMaterial
          color={color}
          roughness={roughness}
          metalness={metalness}
          wireframe={wireframe}
        />
      </mesh>

      {/* Right Sleeve */}
      <mesh position={[0.95, 0.6, 0]} rotation={[0, 0, -0.4]}>
        <cylinderGeometry args={[0.22, 0.28, 1.0, 24]} />
        <meshStandardMaterial
          color={color}
          roughness={roughness}
          metalness={metalness}
          wireframe={wireframe}
        />
      </mesh>

      {/* Collar Accent */}
      <mesh position={[0, 1.1, 0.2]} rotation={[0.4, 0, 0]}>
        <torusGeometry args={[0.32, 0.06, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

export default function GarmentCanvas({
  color,
  roughness,
  metalness,
  wireframe,
  autoRotate,
}: GarmentMeshProps) {
  return (
    <div className="w-full h-[520px] bg-[#090d16] rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-[0_0_40px_rgba(212,175,55,0.15)] relative">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#D4AF37" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <Stage environment="city" intensity={0.6}>
            <GarmentMesh
              color={color}
              roughness={roughness}
              metalness={metalness}
              wireframe={wireframe}
              autoRotate={autoRotate}
            />
          </Stage>
        </Float>

        <OrbitControls makeDefault enableZoom={true} maxPolarAngle={Math.PI / 1.75} />
      </Canvas>

      <div className="absolute bottom-4 left-4 bg-[#0b1120]/80 backdrop-blur-md border border-[#D4AF37]/30 px-3 py-1.5 rounded-xl text-[10px] font-mono text-[#D4AF37] font-bold">
        360° DRAG TO ROTATE • SCROLL TO ZOOM
      </div>
    </div>
  );
}
