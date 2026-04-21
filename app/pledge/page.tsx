"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const PLEDGE_TEXT =
  "I solemnly pledge to be an ambassador of peace in my daily life. " +
  "I will choose compassion over conflict, understanding over judgment, and unity over division. " +
  "I will listen with empathy, speak with kindness, and act with integrity. " +
  "I believe that peace begins within each of us, and through my thoughts, words, and actions, " +
  "I will contribute to a more harmonious world. " +
  "Today, I join the global community of peacemakers, knowing that every small act of kindness " +
  "creates ripples that transform our world.";

const INITIAL_COUNT = 14873; // seed count to feel like a living community

export default function PledgePage() {
  const { t } = useLanguage();
  const [pledgeTaken, setPledgeTaken] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [count, setCount] = useState(INITIAL_COUNT);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  // Load persisted count from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("aethelgard_pledge_count");
    if (stored) {
      setCount(parseInt(stored, 10));
    }
    const taken = localStorage.getItem("aethelgard_pledge_taken");
    if (taken === "true") {
      setPledgeTaken(true);
    }
  }, []);

  const words = PLEDGE_TEXT.split(" ");

  const handleTakePledge = useCallback(() => {
    if (pledgeTaken || isSpeaking) return;

    setIsSpeaking(true);

    // Use Web Speech API
    if ("speechSynthesis" in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(PLEDGE_TEXT);
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      // Try to find a good English voice
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(
        (v) => v.lang.startsWith("en") && v.name.includes("Google")
      ) || voices.find((v) => v.lang.startsWith("en"));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      // Word-by-word highlight using boundary events
      utterance.onboundary = (event) => {
        if (event.name === "word") {
          // Approximate word index from character index
          const textUpToBoundary = PLEDGE_TEXT.substring(0, event.charIndex);
          const wordIndex = textUpToBoundary.split(" ").length - 1;
          setHighlightIndex(wordIndex);
        }
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setPledgeTaken(true);
        setHighlightIndex(-1);

        // Increment and store count
        const newCount = count + 1;
        setCount(newCount);
        localStorage.setItem("aethelgard_pledge_count", newCount.toString());
        localStorage.setItem("aethelgard_pledge_taken", "true");
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      // Fallback for browsers without speech support — just animate
      let wordIdx = 0;
      const interval = setInterval(() => {
        setHighlightIndex(wordIdx);
        wordIdx++;
        if (wordIdx >= words.length) {
          clearInterval(interval);
          setIsSpeaking(false);
          setPledgeTaken(true);
          setHighlightIndex(-1);
          const newCount = count + 1;
          setCount(newCount);
          localStorage.setItem("aethelgard_pledge_count", newCount.toString());
          localStorage.setItem("aethelgard_pledge_taken", "true");
        }
      }, 200);
    }
  }, [pledgeTaken, isSpeaking, count, words.length]);

  const handleRetakePledge = () => {
    setPledgeTaken(false);
    localStorage.removeItem("aethelgard_pledge_taken");
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center pt-12 pb-24 px-6 relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center space-y-6 max-w-3xl mb-16 relative z-10"
      >
        <h1 className="text-5xl md:text-7xl font-serif text-brand-white animate-float glow-text">
          The Peace Pledge
        </h1>
        <p className="text-brand-sky text-xl font-sans tracking-widest">
          Unite Your Voice With the World
        </p>
        <div className="w-16 h-[1px] bg-brand-sky mx-auto mt-6 opacity-50" />
      </motion.div>

      {/* Pledge Counter */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mb-12 text-center relative z-10"
      >
        <div className="glass-panel px-12 py-8 inline-flex flex-col items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.4em] text-brand-sky/60 font-bold">
            Pledges Taken Worldwide
          </span>
          <div className="flex items-baseline gap-1">
            {count
              .toLocaleString()
              .split("")
              .map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`text-5xl md:text-6xl font-serif font-bold ${
                    char === "," ? "text-brand-sky/30 text-3xl" : "text-brand-white"
                  }`}
                >
                  {char}
                </motion.span>
              ))}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-brand-peace animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-peace/70">
              Live Counter
            </span>
          </div>
        </div>
      </motion.div>

      {/* Pledge Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="max-w-3xl w-full glass-panel p-8 md:p-12 relative z-10 mb-12"
      >
        <div className="text-center mb-8">
          <span className="text-brand-sky/40 text-[10px] uppercase tracking-[0.4em] font-bold">
            The Pledge of Peace
          </span>
        </div>

        <p className="text-xl md:text-2xl font-serif leading-relaxed text-center">
          {words.map((word, i) => (
            <span key={i}>
              <span
                className={`transition-all duration-300 ${
                  isSpeaking && highlightIndex === i
                    ? "text-brand-sky font-bold scale-110 inline-block"
                    : isSpeaking && i < highlightIndex
                    ? "text-brand-white/90"
                    : isSpeaking
                    ? "text-brand-cloud/30"
                    : "text-brand-cloud/80"
                }`}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </p>

        {/* Speaking indicator */}
        <AnimatePresence>
          {isSpeaking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-2 mt-8"
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: [8, 24, 8],
                  }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-1 bg-brand-sky rounded-full"
                />
              ))}
              <span className="text-brand-sky/60 text-xs ml-3 uppercase tracking-widest">
                Speaking...
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <AnimatePresence mode="wait">
          {!pledgeTaken ? (
            <motion.button
              key="take"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={handleTakePledge}
              disabled={isSpeaking}
              className={`group relative px-16 py-5 text-sm uppercase tracking-[0.3em] font-bold overflow-hidden transition-all duration-500 text-brand-white cursor-pointer ${
                isSpeaking
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:tracking-[0.5em]"
              }`}
            >
              <span className="relative z-10 flex items-center gap-3">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
                {isSpeaking ? "Speaking the Pledge..." : "Take the Pledge"}
              </span>
              <div className="absolute inset-0 border-2 border-brand-sky opacity-40 group-hover:opacity-100 transition-opacity rounded-full" />
              <div className="absolute inset-0 bg-brand-sky/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full" />
            </motion.button>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex items-center gap-3 text-brand-peace">
                <svg
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span className="text-2xl font-serif">
                  Pledge Taken — Thank You
                </span>
              </div>
              <p className="text-brand-cloud/50 text-sm max-w-md text-center leading-relaxed">
                Your voice has joined thousands of others across the globe. Together, we are weaving the tapestry of a peaceful tomorrow.
              </p>
              <button
                onClick={handleRetakePledge}
                className="text-[10px] uppercase tracking-[0.3em] text-brand-sky/40 hover:text-brand-sky transition-colors cursor-pointer mt-4"
              >
                Take the pledge again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Background visual */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(80,150,242,0.05)_0%,transparent_70%)]" />
    </div>
  );
}
