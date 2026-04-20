"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Wind } from "lucide-react";

import { useLanguage } from "@/lib/LanguageContext";

export function WellOfIntent() {
  const { t } = useLanguage();
  const [text, setText] = useState("");
  const [frequency, setFrequency] = useState(50);
  const [location, setLocation] = useState("Detecting origin...");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Simulated geolocation
    setTimeout(() => setLocation("Reykjavík, Iceland"), 2000);
  }, []);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setText("");
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    }, 4000);
  };

  return (
    <section className="py-24 px-6 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="max-w-xl w-full glass-panel p-8 md:p-10 relative z-10 transition-all duration-700">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form 
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              onSubmit={handleSubmit}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <h3 className="text-4xl font-serif">{t("intent_title")}</h3>
                <p className="text-brand-sea/60 font-sans tracking-widest text-sm uppercase">{t("well_subheading")}</p>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-4 text-brand-cloud/40">
                  <MapPin size={18} />
                  <input 
                    type="text" 
                    value={location} 
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm focus:text-brand-mint transition-colors"
                  />
                </div>

                <div className="relative group">
                  <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={handleInput}
                    placeholder={t("placeholder_text")}
                    className="w-full bg-transparent border-b border-white/10 py-4 text-2xl font-serif outline-none focus:border-brand-sea transition-all resize-none min-h-[100px] placeholder:text-white/10"
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] bg-brand-sky w-0 group-focus-within:w-full transition-all duration-1000" />
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-brand-cloud/40 font-bold">
                    <span className={frequency < 33 ? "text-brand-sky" : ""}>{t("frequency_calm")}</span>
                    <span className={frequency >= 33 && frequency <= 66 ? "text-brand-sky" : ""}>{t("frequency_neutral")}</span>
                    <span className={frequency > 66 ? "text-brand-sky" : ""}>{t("frequency_energized")}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="100" 
                    value={frequency}
                    onChange={(e) => setFrequency(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-brand-white/10 rounded-full appearance-none cursor-pointer accent-brand-sky"
                  />
                </div>
              </div>

              <div className="flex justify-center pt-8">
                <button 
                  type="submit"
                  className="group relative px-12 py-4 text-sm uppercase tracking-[0.3em] font-bold overflow-hidden transition-all duration-500 hover:tracking-[0.5em] text-brand-white"
                >
                  <span className="relative z-10">{t("release_button")}</span>
                  <div className="absolute inset-0 border border-brand-sky opacity-20 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-brand-sky/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-[400px] flex flex-col items-center justify-center text-center space-y-6"
            >
              <Wind className="text-brand-mint animate-pulse" size={48} />
              <p className="text-2xl font-serif text-brand-mint/80">{t("success_message")}</p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [-20, -100], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                    className="w-1 h-1 bg-brand-sea rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Background visual - ripple effect */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(74,171,154,0.05)_0%,transparent_70%)]" />
    </section>
  );
}
