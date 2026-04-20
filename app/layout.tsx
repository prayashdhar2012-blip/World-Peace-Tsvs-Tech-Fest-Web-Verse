import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { StarBackground } from "@/components/StarBackground";
import { SidePrism } from "@/components/SidePrism";
import { SplineBackground } from "@/components/SplineBackground";

import { Footer } from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

import { CursorBlob } from "@/components/CursorBlob";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "World Peace | The Sanctuary of Unity",
  description: "A digital ecosystem for global peace through Collective Mindfulness.",
};

import { LanguageProvider } from "@/lib/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-brand-cloud overflow-x-hidden selection:bg-brand-sky selection:text-white">
        <LanguageProvider>
          <StarBackground />
          <SplineBackground />
          <SidePrism />
          <CursorBlob />
          
          {/* Atmospheric Layers */}
          <div className="grain-overlay" />
          
          <TopNav />
          <main className="relative z-10 flex-1 flex flex-col pt-32">
            {children}
          </main>
          
          <ContactForm />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
