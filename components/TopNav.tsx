"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { useLanguage } from "@/lib/LanguageContext";

export function TopNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const LINKS = [
    { name: t("nav_sanctuary"), path: "/" },
    { name: t("nav_peace_map"), path: "/map" },
    { name: t("nav_well_of_intent"), path: "/intent" },
    { name: t("nav_manifesto"), path: "/manifesto" },
    { name: "Pledge", path: "/pledge" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 py-6 px-12 glass-panel !border-x-0 !border-t-0 !rounded-none !bg-brand-deep/80 mt-12 bg-opacity-50">
      <nav className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-serif tracking-wide text-brand-white hover:text-brand-sky transition-colors">
          {t("brand_name")}
        </Link>

        <div className="flex gap-8 items-center relative">
          {LINKS.map((tab) => {
            const isActive = pathname === tab.path;
            
            return (
              <Link 
                key={tab.path} 
                href={tab.path}
                className={`relative px-4 py-2 text-sm uppercase tracking-widest transition-colors duration-500 font-medium ${
                  isActive ? "text-brand-sky font-bold" : "text-brand-cloud/70 hover:text-brand-cloud"
                }`}
              >
                {tab.name}
                {isActive && (
                  <motion.div
                    layoutId="activeTabBadge"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-sky"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            )
          })}
        </div>
      </nav>
    </header>
  );
}
