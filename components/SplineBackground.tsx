"use client";

import { SplineScene } from './SplineScene';

export function SplineBackground() {
  return (
    <div className="fixed inset-0 w-full h-full z-[-1] pointer-events-auto overflow-hidden">
      <SplineScene 
        scene="https://prod.spline.design/xD8YXuFSCfN7f2Sq/scene.splinecode" 
      />
      {/* Subtle brand tint overlay */}
      <div className="absolute inset-0 bg-brand-deep/30 pointer-events-none mix-blend-multiply" />
    </div>
  );
}
