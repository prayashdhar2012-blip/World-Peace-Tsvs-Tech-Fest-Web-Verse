"use client";

import { motion } from "framer-motion";
import { InfinitePulseMarquee } from "@/components/InfinitePulseMarquee";
import { Testimonials } from "@/components/Testimonials";
import { useLanguage } from "@/lib/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="relative w-full overflow-x-hidden pt-20">
      <InfinitePulseMarquee position="top" />

      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center relative px-6 w-full">
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center gap-8 mt-12 z-20 h-full">
          {/* Top Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-center w-full"
          >
            <h1 className="text-7xl md:text-9xl font-serif text-brand-white animate-float glow-text drop-shadow-2xl">
              {t("hero_title")}
            </h1>
            <p className="text-brand-sky text-2xl md:text-3xl font-sans tracking-widest mt-6">
              {t("hero_subtitle")}
            </p>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 2, delay: 0.5 }}
             className="w-full flex-1 min-h-[300px] md:min-h-[400px] flex items-center justify-center relative mt-12"
          >
          </motion.div>

          <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, delay: 1 }}
              className="text-lg text-brand-cloud/60 mt-8 max-w-xl text-center leading-relaxed"
          >
              {t("hero_description")}
          </motion.p>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      <InfinitePulseMarquee position="bottom" />
    </main>
  );
}
