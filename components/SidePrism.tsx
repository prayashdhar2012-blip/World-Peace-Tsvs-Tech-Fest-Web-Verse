"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { KineticPrism } from "@/components/KineticPrism";

export function SidePrism() {
  return (
    <motion.div 
      drag
      dragMomentum={false}
      whileHover={{ scale: 1.05 }}
      whileDrag={{ scale: 1.1, cursor: "grabbing" }}
      className="fixed bottom-10 left-10 w-[450px] h-[450px] z-[100] cursor-grab pointer-events-auto transition-shadow duration-700 filter drop-shadow-[0_0_40px_rgba(80,150,242,0.3)] bg-gradient-to-tr from-white/5 to-transparent rounded-full backdrop-blur-[2px]"
    >
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} color="#5CB9F2" intensity={6} />
        <KineticPrism />
      </Canvas>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-[8px] text-brand-sky font-sans tracking-[0.5em] uppercase opacity-20 translate-y-32">
          Drag to Reposition
        </div>
      </div>
    </motion.div>
  );
}
