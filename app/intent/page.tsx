import { WellOfIntent } from "@/components/WellOfIntent";
import { FixedThoughtBox } from "@/components/FixedThoughtBox";

export default function IntentPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center pt-12 relative">
      <div className="max-w-3xl text-center space-y-6 px-6 relative z-10 mb-8">
        <h1 className="text-5xl md:text-6xl font-serif text-brand-cloud">The Well of Intent</h1>
        <p className="text-xl text-brand-mint font-sans max-w-2xl mx-auto">Cast your frequencies into the global reservoir.</p>
        <p className="text-brand-cloud/60 font-sans leading-relaxed">
          The Well of Intent is not merely a digital form—it is a collective chalice. 
          When we align our thoughts towards peace, harmony, and interconnectedness, we generate a tangible resonance. 
          Share your intention below, and watch as it joins thousands of others in the global stream.
        </p>
      </div>

      <div className="w-full relative z-10">
        <WellOfIntent />
      </div>

      <div className="mt-12 w-full">
        <FixedThoughtBox 
          title="Daily Intention" 
          text="Each thought entered into the well is broadcast globally. The ripple effect of a single human's desire for global peace affects thousands down the line without them ever knowing your name." 
        />
      </div>
    </div>
  );
}
