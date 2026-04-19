"use client";

import { Canvas } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import { KineticPrism } from "./KineticPrism";

export function PrismNavigation() {
  return (
    <div className="fixed bottom-12 right-12 w-48 h-48 z-50 cursor-grab active:cursor-grabbing">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} color="#D4AF37" intensity={1} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <KineticPrism />
        </Float>
      </Canvas>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-[10px] text-brand-amber font-sans tracking-[0.3em] uppercase opacity-40 translate-y-20">
          Rotate to explore
        </div>
      </div>
    </div>
  );
}
