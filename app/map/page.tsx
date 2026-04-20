"use client";

import { GlobalResonanceMap } from "@/components/GlobalResonanceMap";
import { FixedThoughtBox } from "@/components/FixedThoughtBox";
import { useLanguage } from "@/lib/LanguageContext";

export default function MapPage() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-start min-h-screen pt-4 pb-12 px-6 relative w-full">
      <div className="text-center space-y-6 max-w-4xl px-6 mb-8 relative z-10 shrink-0">
        <h1 className="text-5xl md:text-6xl font-serif text-brand-cloud animate-float">{t("map_title")}</h1>
        <p className="text-brand-mint text-xl font-sans tracking-widest">{t("map_subtitle")}</p>
        <div className="w-16 h-[1px] bg-brand-sea mx-auto mt-6 opacity-50" />
      </div>
      
      <div className="w-full relative z-10 flex-1 flex flex-col justify-center min-h-[500px]">
        <GlobalResonanceMap />
      </div>

      <FixedThoughtBox 
        title={t("map_insight_title")}
        text={t("map_insight_text")} 
      />
    </div>
  );
}
