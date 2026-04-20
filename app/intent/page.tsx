"use client";

import { WellOfIntent } from "@/components/WellOfIntent";
import { FixedThoughtBox } from "@/components/FixedThoughtBox";
import { useLanguage } from "@/lib/LanguageContext";

export default function IntentPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center pt-12 relative">
      <div className="max-w-3xl text-center space-y-6 px-6 relative z-10 mb-8">
        <h1 className="text-5xl md:text-6xl font-serif text-brand-cloud">{t("intent_title")}</h1>
        <p className="text-xl text-brand-mint font-sans max-w-2xl mx-auto">{t("intent_subtitle")}</p>
        <p className="text-brand-cloud/60 font-sans leading-relaxed">
          {t("intent_description")}
        </p>
      </div>

      <div className="w-full relative z-10">
        <WellOfIntent />
      </div>

      <div className="mt-12 w-full">
        <FixedThoughtBox 
          title={t("intent_insight_title")} 
          text={t("intent_insight_text")} 
        />
      </div>
    </div>
  );
}
