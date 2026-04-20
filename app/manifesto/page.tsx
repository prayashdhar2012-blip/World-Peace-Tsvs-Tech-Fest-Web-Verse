"use client";

import { motion } from "framer-motion";
import { FixedThoughtBox } from "@/components/FixedThoughtBox";
import { useLanguage } from "@/lib/LanguageContext";

export default function ManifestoPage() {
  const { t } = useLanguage();

  return (
    <div className="py-24 px-6 min-h-[80vh] flex flex-col items-center relative">
      <div className="w-full max-w-4xl text-center space-y-8 mb-12 relative z-10">
        <h1 className="text-6xl md:text-7xl font-serif text-brand-cloud animate-float uppercase tracking-tight">{t("manifesto_title")}</h1>
        <div className="w-32 h-[1px] bg-brand-sea mx-auto opacity-50" />
        <p className="text-xl text-brand-cloud/70 font-sans leading-relaxed text-justify md:text-center mt-8">
          {t("manifesto_description")}
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8 glass-panel p-8 md:p-12"
        >
          <span className="text-brand-mint text-xs uppercase tracking-[0.4em] font-bold">{t("living_manifesto_label")}</span>
          <h2 className="text-5xl lg:text-6xl font-serif leading-tight text-brand-cloud">
            {t("manifesto_quote")}
          </h2>
          <p className="text-brand-cloud/60 font-sans text-lg">
            {t("manifesto_subtext")}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-col justify-end space-y-8 md:space-y-12 p-6 md:p-12"
        >
          <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
            <div className="w-16 h-16 rounded-full border border-brand-sea/30 group-hover:border-brand-sea group-hover:bg-brand-sea/10 flex items-center justify-center text-brand-sea text-2xl transition-all duration-500 shadow-[0_0_15px_rgba(74,171,154,0.2)]">01</div>
            <div>
              <p className="text-2xl font-serif text-brand-cloud mb-2">{t("step_1_title")}</p>
              <p className="text-sm text-brand-cloud/50">{t("step_1_text")}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
            <div className="w-16 h-16 rounded-full border border-brand-sea/30 group-hover:border-brand-sea group-hover:bg-brand-sea/10 flex items-center justify-center text-brand-sea text-2xl transition-all duration-500 shadow-[0_0_15px_rgba(74,171,154,0.2)]">02</div>
            <div>
              <p className="text-2xl font-serif text-brand-cloud mb-2">{t("step_2_title")}</p>
              <p className="text-sm text-brand-cloud/50">{t("step_2_text")}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
            <div className="w-16 h-16 rounded-full border border-brand-sea/30 group-hover:border-brand-sea group-hover:bg-brand-sea/10 flex items-center justify-center text-brand-sea text-2xl transition-all duration-500 shadow-[0_0_15px_rgba(74,171,154,0.2)]">03</div>
            <div>
              <p className="text-2xl font-serif text-brand-cloud mb-2">{t("step_3_title")}</p>
              <p className="text-sm text-brand-cloud/50">{t("step_3_text")}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full relative z-10 mt-16 max-w-7xl mx-auto">
        <FixedThoughtBox 
          title={t("prime_directive_title")} 
          text={t("prime_directive_text")} 
        />
      </div>
    </div>
  );
}
