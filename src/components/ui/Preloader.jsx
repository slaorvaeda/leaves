"use client";

import { useState, useEffect } from "react";
import { useLayout } from "@/context/LayoutContext";

export default function Preloader() {
  const { isPreloading, loaderTheme } = useLayout();
  const [mounted, setMounted] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  // Initial load timer
  useEffect(() => {
    const timer1 = setTimeout(() => setFadeOut(true), 1600);
    const timer2 = setTimeout(() => setMounted(false), 2200);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Sync with context preloading
  useEffect(() => {
    if (isPreloading) {
      setMounted(true);
      setFadeOut(false);
    } else {
      setFadeOut(true);
      const timer = setTimeout(() => {
        setMounted(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isPreloading]);

  if (!mounted && !isPreloading) return null;

  const isGold = loaderTheme === "gold";

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
        isGold ? "bg-zinc-950" : "bg-[#FDFBF7]"
      } ${fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* Animated Logo Container */}
      <div className="relative flex flex-col items-center gap-4">
        {/* Soft glow behind the logo */}
        <div 
          className={`absolute w-48 h-20 rounded-full blur-3xl animate-pulse transition-colors duration-500 ${
            isGold ? "bg-amber-500/15" : "bg-emerald-500/10"
          }`} 
        />
        
        {/* Logo block with sliding scan reveal */}
        <div 
          className="relative w-52 h-20 overflow-hidden"
          style={{
            animation: "revealLeftToRight 1.8s cubic-bezier(0.77, 0, 0.175, 1) forwards"
          }}
        >
          <div 
            className="w-full h-full transition-all duration-500"
            style={{
              backgroundImage: isGold ? "url('/professtional.png')" : "url('/logo.png')",
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              filter: isGold 
                ? "sepia(1) saturate(6) hue-rotate(5deg) brightness(0.95) contrast(1.1)" 
                : "none"
            }}
          />
        </div>
      </div>

      {/* Inject custom sliding reveal keyframe animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes revealLeftToRight {
          0% {
            clip-path: inset(0 100% 0 0);
          }
          100% {
            clip-path: inset(0 0 0 0);
          }
        }
      `}} />
    </div>
  );
}
