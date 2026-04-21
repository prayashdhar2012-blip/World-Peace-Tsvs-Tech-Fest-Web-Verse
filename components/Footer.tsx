import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full py-16 px-6 border-t border-brand-sky/10 bg-[#030812] relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Top Row — Brand + Social */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-2xl font-serif tracking-wide text-brand-white">WORLD PEACE</span>
            <p className="text-brand-cloud/40 text-xs uppercase tracking-[0.3em]">
              The Sanctuary of Unity
            </p>
          </div>

          {/* Social Media Links */}
          <div className="flex gap-6 items-center">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
               className="group relative w-10 h-10 rounded-full border border-brand-sky/20 flex items-center justify-center hover:border-brand-sky/60 hover:bg-brand-sky/10 transition-all duration-500">
              <svg className="w-4 h-4 text-brand-cloud/50 group-hover:text-brand-sky transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
               className="group relative w-10 h-10 rounded-full border border-brand-sky/20 flex items-center justify-center hover:border-brand-sky/60 hover:bg-brand-sky/10 transition-all duration-500">
              <svg className="w-4 h-4 text-brand-cloud/50 group-hover:text-brand-sky transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
               className="group relative w-10 h-10 rounded-full border border-brand-sky/20 flex items-center justify-center hover:border-brand-sky/60 hover:bg-brand-sky/10 transition-all duration-500">
              <svg className="w-4 h-4 text-brand-cloud/50 group-hover:text-brand-sky transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
               className="group relative w-10 h-10 rounded-full border border-brand-sky/20 flex items-center justify-center hover:border-brand-sky/60 hover:bg-brand-sky/10 transition-all duration-500">
              <svg className="w-4 h-4 text-brand-cloud/50 group-hover:text-brand-sky transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-sky/20 to-transparent mb-10" />

        {/* Bottom Row — Credits + Links + Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="flex flex-col gap-1.5">
            <p className="text-brand-cloud/60 text-sm font-sans tracking-widest">
              Created by{" "}
              <span className="text-brand-sky font-bold">Prayash Dhar</span>
              {" "}&{" "}
              <span className="text-brand-sky font-bold">Arnav Jain</span>
            </p>
            <p className="text-brand-cloud/30 text-[10px] uppercase tracking-[0.3em]">
              Billabong High International School, Bhopal
            </p>
          </div>

          <div className="flex gap-8 items-center">
            <Link href="/manifesto" className="text-brand-cloud/30 text-xs uppercase tracking-widest hover:text-brand-sky transition-colors duration-300">
              Manifesto
            </Link>
            <Link href="/map" className="text-brand-cloud/30 text-xs uppercase tracking-widest hover:text-brand-sky transition-colors duration-300">
              Peace Map
            </Link>
            <Link href="/intent" className="text-brand-cloud/30 text-xs uppercase tracking-widest hover:text-brand-sky transition-colors duration-300">
              Well of Intent
            </Link>
            <Link href="/pledge" className="text-brand-cloud/30 text-xs uppercase tracking-widest hover:text-brand-sky transition-colors duration-300">
              Pledge
            </Link>
          </div>

          <div className="text-brand-cloud/20 text-[10px] uppercase tracking-[0.2em]">
            &copy; 2026 Collective Unity Project
          </div>
        </div>
      </div>
    </footer>
  );
}
