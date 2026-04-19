export function Footer() {
  return (
    <footer className="w-full py-12 px-6 border-t border-brand-sky/10 bg-brand-deep/5 backdrop-blur-sm relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-brand-cloud/60 text-sm font-sans tracking-widest">
            Built by <span className="text-brand-sky font-bold">Prayash Dhar</span>
          </p>
          <p className="text-brand-cloud/40 text-[10px] uppercase tracking-[0.3em]">
            Bilabong High International School
          </p>
        </div>
        
        <div className="flex gap-8 items-center">
          <div className="text-brand-cloud/20 text-[10px] uppercase tracking-[0.2em]">
            &copy; 2026 Collective Unity Project
          </div>
        </div>
      </div>
    </footer>
  );
}
