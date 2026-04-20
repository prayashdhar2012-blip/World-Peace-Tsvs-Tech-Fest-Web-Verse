"use client";

import { motion } from "framer-motion";

const testimonies = [
  {
    name: "Mahatma Gandhi",
    role: "Prophet of Non-Violence",
    quote: "Peace is its own reward.",
    color: "var(--color-brand-blue)"
  },
  {
    name: "Martin Luther King Jr.",
    role: "Civil Rights Leader",
    quote: "Peace is not merely a distant goal that we seek, but a means by which we arrive at that goal.",
    color: "var(--color-brand-sky)"
  },
  {
    name: "Mother Teresa",
    role: "Saint of the Gutters",
    quote: "Peace begins with a smile.",
    color: "var(--color-brand-peace)"
  },
  {
    name: "Nelson Mandela",
    role: "Architect of Reconciliation",
    quote: "Peace is the greatest weapon for development that any person can have.",
    color: "var(--color-brand-deep)"
  },
  {
    name: "Malala Yousafzai",
    role: "Advocate for Education",
    quote: "With guns you can kill terrorists, with education you can kill terrorism.",
    color: "var(--color-brand-soft)"
  }
];

import { useLanguage } from "@/lib/LanguageContext";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="pb-48 pt-32 px-6 w-full max-w-7xl mx-auto z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-serif text-brand-white mb-4">{t("testimonials_title")}</h2>
        <div className="h-1 w-24 bg-brand-peace mx-auto rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonies.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            transition={{ 
              duration: 0.6, 
              delay: index * 0.1,
              ease: "easeOut"
            }}
            viewport={{ once: true }}
            className="glass-panel p-8 flex flex-col justify-between h-full relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-blue/20 to-transparent -mr-12 -mt-12 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            
            <div className="relative z-10">
              <span className="text-5xl font-serif text-brand-sky/20 absolute -top-4 -left-2">&quot;</span>
              <p className="text-xl italic text-brand-cloud/90 leading-relaxed mb-8 relative z-10">
                {item.quote}
              </p>
            </div>

            <div className="border-t border-brand-soft/10 pt-6">
              <h4 className="text-lg font-bold text-brand-white">{item.name}</h4>
              <p className="text-sm text-brand-sky uppercase tracking-widest mt-1">{item.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
