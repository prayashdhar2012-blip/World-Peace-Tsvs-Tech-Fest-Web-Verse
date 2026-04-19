"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function StarBackground() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (pathname === "/") return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: {x: number, y: number, z: number}[] = [];
    let animationFrameId: number;
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    for(let i = 0; i < 200; i++) {
        particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            z: Math.random() * 2 + 0.1
        });
    }

    const render = () => {
        ctx.clearRect(0, 0, w, h); // Clear canvas instead of filling with black
        
        ctx.fillStyle = '#9BDAF2'; // Use the new theme blue for stars
        for(const p of particles) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.z, 0, Math.PI * 2);
            ctx.fill();
            p.y -= p.z * 0.15; // Slow moving upwards
            if (p.y < 0) p.y = h;
        }
        animationFrameId = requestAnimationFrame(render);
    };
    render();

    const handleResize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', handleResize);
    };
  }, [pathname]);

  if (pathname === "/") return null; // Exclude Sanctuary page

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0 pointer-events-none" />;
}
