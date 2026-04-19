"use client";

import { useEffect } from "react";
import { motion, useSpring } from "framer-motion";

export function CursorBlob() {

  // Smooth springs for liquid feel
  const springConfig = { damping: 25, stiffness: 150 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <>
      <style jsx global>{`
        @keyframes liquid {
          0% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: translate(-50%, -50%) rotate(0deg); }
          33% { border-radius: 70% 30% 46% 54% / 30% 29% 71% 70%; transform: translate(-50%, -50%) rotate(120deg); }
          66% { border-radius: 30% 70% 70% 30% / 49% 60% 40% 51%; transform: translate(-50%, -50%) rotate(240deg); }
          100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: translate(-50%, -50%) rotate(360deg); }
        }
        .liquid-blob {
          animation: liquid 8s linear infinite;
        }
      `}</style>
      <motion.div
        className="fixed top-0 left-0 w-32 h-32 bg-brand-sky/20 backdrop-blur-[2px] pointer-events-none z-[9999] liquid-blob mix-blend-screen"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 40px rgba(92, 185, 242, 0.4), inset 0 0 20px rgba(92, 185, 242, 0.2)"
        }}
      />
    </>
  );
}
