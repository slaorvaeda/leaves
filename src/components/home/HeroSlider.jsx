"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function HeroSlider({ isPremium }) {
  const [currentBanner, setCurrentBanner] = useState(0);
  const BANNERS = ["/banner1.png", "/banner2.png", "/banner3.png"];
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isPremium) {
      const timer = setInterval(() => {
        setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
      }, 4500);
      return () => clearInterval(timer);
    }
  }, [isPremium]);

  // Adjust playback speed of the premium background video to make it slow and elegant
  useEffect(() => {
    if (isPremium && videoRef.current) {
      videoRef.current.playbackRate = 0.6; // plays at 60% speed
    }
  }, [isPremium]);

  return (
    <section className={`relative w-full h-[400px] sm:h-[600px] lg:h-[650px] overflow-hidden transition-colors duration-500 border-b ${
      isPremium ? "border-amber-500/15 bg-zinc-950" : "border-zinc-100 bg-[#FDFBF7]"
    }`}>
      {isPremium ? (
        // Premium Layout: Luxury background video playing at slower speed
        <div className="absolute inset-0 w-full h-full">
          <video
            ref={videoRef}
            src="/original-396ebf73041764c4b0bcb70a4b94a17f.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Subtle golden blend overlay for premium layout */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 pointer-events-none" />
          <div className="absolute inset-0 bg-amber-950/5 mix-blend-color-burn pointer-events-none" />
        </div>
      ) : (
        // Normal Layout: Auto sliding images
        <>
          {BANNERS.map((banner, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentBanner ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={banner}
                alt={`Colorier Leaves Banner ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
          ))}
          
          {/* Slide Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {BANNERS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentBanner
                    ? "bg-[#1e5f5a] w-6"
                    : "bg-white/50 hover:bg-white"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
