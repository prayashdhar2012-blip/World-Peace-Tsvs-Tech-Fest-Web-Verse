"use client";

import { motion } from "framer-motion";
import { FixedThoughtBox } from "@/components/FixedThoughtBox";

export default function ManifestoPage() {
  return (
    <div className="py-24 px-6 min-h-[80vh] flex flex-col items-center relative">
      <div className="w-full max-w-4xl text-center space-y-8 mb-12 relative z-10">
        <h1 className="text-6xl md:text-7xl font-serif text-brand-cloud animate-float uppercase tracking-tight">The World Peace Ethos</h1>
        <div className="w-32 h-[1px] bg-brand-sea mx-auto opacity-50" />
        <p className="text-xl text-brand-cloud/70 font-sans leading-relaxed text-justify md:text-center mt-8">
          We stand at the precipice of a new era. For millennia, humanity has built physical sanctuaries to align mind and spirit. 
          Today, we construct a digital one. Aethelgard is an open-source monument to human connection—a living, breathing ecosystem 
          designed to dissolve borders, quiet the ego, and amplify our shared frequencies. When you enter this space, you are asked 
          only to bring your patience and your willingness to listen.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8 glass-panel p-8 md:p-12"
        >
          <span className="text-brand-mint text-xs uppercase tracking-[0.4em] font-bold">Living Manifesto</span>
          <h2 className="text-5xl lg:text-6xl font-serif leading-tight text-brand-cloud">
            &quot;When the power of love overcomes the love of power, the world will know peace.&quot;
          </h2>
          <p className="text-brand-cloud/60 font-sans text-lg">
            Our technology merely visualizes what ancient wisdom has always known: the illusion of separation is exactly that—an illusion. 
            Through deliberate design and mindful interaction, we remind ourselves of the invisible web connecting us all.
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
              <p className="text-2xl font-serif text-brand-cloud mb-2">Acknowledge Interconnectedness</p>
              <p className="text-sm text-brand-cloud/50">Every action creates ripples in the global network.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
            <div className="w-16 h-16 rounded-full border border-brand-sea/30 group-hover:border-brand-sea group-hover:bg-brand-sea/10 flex items-center justify-center text-brand-sea text-2xl transition-all duration-500 shadow-[0_0_15px_rgba(74,171,154,0.2)]">02</div>
            <div>
              <p className="text-2xl font-serif text-brand-cloud mb-2">Release Judgmental Frequencies</p>
              <p className="text-sm text-brand-cloud/50">To listen truly, we must first collapse the walls of assumption.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
            <div className="w-16 h-16 rounded-full border border-brand-sea/30 group-hover:border-brand-sea group-hover:bg-brand-sea/10 flex items-center justify-center text-brand-sea text-2xl transition-all duration-500 shadow-[0_0_15px_rgba(74,171,154,0.2)]">03</div>
            <div>
              <p className="text-2xl font-serif text-brand-cloud mb-2">Radiate Collective Mindfulness</p>
              <p className="text-sm text-brand-cloud/50">Transform passive observation into active global empathy.</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full relative z-10 mt-16 max-w-7xl mx-auto">
        <FixedThoughtBox 
          title="The Prime Directive" 
          text="Peace is structurally resilient. When unity replaces separation ideologically, our technological output naturally harmonizes. The manifesto is a living document, adapting constantly to the collective." 
        />
      </div>
    </div>
  );
}
