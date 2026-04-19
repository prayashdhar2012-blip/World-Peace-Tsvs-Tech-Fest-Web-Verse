import { GlobalResonanceMap } from "@/components/GlobalResonanceMap";
import { FixedThoughtBox } from "@/components/FixedThoughtBox";

export default function MapPage() {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen pt-4 pb-12 px-6 relative w-full">
      <div className="text-center space-y-6 max-w-4xl px-6 mb-8 relative z-10 shrink-0">
        <h1 className="text-5xl md:text-6xl font-serif text-brand-cloud animate-float">Global Peace Map</h1>
        <p className="text-brand-mint text-xl font-sans tracking-widest">Connect with the threads of humanity.</p>
        <div className="w-16 h-[1px] bg-brand-sea mx-auto mt-6 opacity-50" />
      </div>
      
      <div className="w-full relative z-10 flex-1 flex flex-col justify-center min-h-[500px]">
        <GlobalResonanceMap />
      </div>

      <FixedThoughtBox 
        title="Global Insight"
        text="The lines you see represent the invisible bonds of peace that exist between cultures. Despite the distances, standard human intention toward peace unifies all marked nodes consistently over time." 
      />
    </div>
  );
}
