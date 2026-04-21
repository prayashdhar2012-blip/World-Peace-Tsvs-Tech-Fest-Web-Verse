"use client";

import { motion, useAnimationFrame, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { useScrollSpeed } from "@/hooks/useScrollSpeed";

const SCRIPTS = [
  { text: "शान्तिः", lang: "sa" },    // Sanskrit
  { text: "ܫܠܡܐ", lang: "arc" },     // Aramaic
  { text: "Friðr", lang: "non" },    // Old Norse
  { text: "Εἰρήνη", lang: "el" },    // Greek
  { text: "שָׁלוֹם", lang: "he" },    // Hebrew
  { text: "PEACE", lang: "en" },
  { text: "和谐", lang: "zh" },      // Chinese (Harmony)
] as const;

export function InfinitePulseMarquee({ position = "bottom" }: { position?: "top" | "bottom" }) {
  const { setLanguage } = useLanguage();
  const scrollSpeed = useScrollSpeed();
  const baseVelocity = 0.01;
  
  const speedMultiplier = Math.max(0.01, 1 - Math.min(scrollSpeed / 10, 1.0));
  
  const baseX = useMotionValue(0);
  const smoothVelocity = useSpring(speedMultiplier, {
    damping: 50,
    stiffness: 400
  });

  useAnimationFrame((t, delta) => {
    const moveBy = baseVelocity * (delta / 1000) * 50 * smoothVelocity.get();
    baseX.set(baseX.get() - moveBy);
  });

  const x = useTransform(baseX, (v) => `${(v % 100)}%`);

  return (
    <div className={`fixed left-0 w-full overflow-hidden z-40 h-24 flex items-center pointer-events-none ${position === "top" ? "top-0 border-b border-white/5" : "bottom-0 border-t border-white/5"}`}>
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" preserveAspectRatio="none">
          <motion.path
            d="M 0 50 Q 50 10, 100 50 T 200 50 T 300 50 T 400 50 T 500 50 T 600 50 T 700 50 T 800 50 T 900 50 T 1000 50"
            fill="none"
            stroke="var(--color-brand-sky)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      {/* Language hint */}
      <div className={`absolute ${position === "top" ? "bottom-1" : "top-1"} left-1/2 -translate-x-1/2 text-[9px] text-brand-cloud/20 font-sans tracking-[0.3em] uppercase pointer-events-none select-none z-10`}>
        Click any language to translate the site
      </div>

      <motion.div 
        className="flex whitespace-nowrap gap-12 text-4xl font-serif text-brand-cloud/40 uppercase tracking-widest"
        style={{ x }}
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex gap-12">
            {SCRIPTS.map((script, idx) => (
              <span 
                key={`${i}-${idx}`} 
                onClick={() => setLanguage(script.lang)}
                className="hover:text-brand-peace transition-colors duration-500 cursor-pointer pointer-events-auto active:scale-95 transform-gpu"
              >
                {script.text}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
