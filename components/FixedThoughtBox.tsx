export function FixedThoughtBox({ title, text }: { title?: string, text: string }) {
  return (
    <div className="w-full max-w-3xl mx-auto shrink-0 border border-brand-sky/20 backdrop-blur-md bg-brand-deep/20 p-5 md:p-6 rounded-lg mt-8 mb-8 text-left z-10 relative shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      {title && <h3 className="text-brand-peace text-sm tracking-widest uppercase mb-4 font-bold">{title}</h3>}
      <p className="text-brand-cloud/90 font-sans text-base md:text-lg leading-relaxed">
        &quot;{text}&quot;
      </p>
    </div>
  );
}
