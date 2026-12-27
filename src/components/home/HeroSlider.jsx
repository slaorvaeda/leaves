"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const BANNERS = [
  {
    src: "/banner-1.webp",
    alt: "Leaves Herbal Korean Glass Skin Rice Water Facial Kit",
  },
  {
    src: "/banner-2.webp",
    alt: "Leaves Herbal 6-in-1 Salon & At-Home Facial Kits Collection",
  },
  {
    src: "/banner-3.webp",
    alt: "Leaves Herbal Volume, Korean Shine Pro, Hydrate & Keratin Shampoos",
  },
];

const SLIDE_INTERVAL_MS = 5500;

export default function HeroSlider({ isPremium }) {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (isPremium || isPaused || BANNERS.length <= 1) return;

    const timer = setTimeout(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [isPremium, isPaused, currentBanner]);

  // Adjust playback speed of the premium background video to make it slow and elegant
  useEffect(() => {
    if (isPremium && videoRef.current) {
      videoRef.current.playbackRate = 0.6;
    }
  }, [isPremium]);

  const goToPrev = () => {
    setCurrentBanner((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);
  };

  const goToNext = () => {
    setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
  };

  return (
    <section
      className={`group/hero relative w-full aspect-[3/1] lg:aspect-auto lg:h-[480px] overflow-hidden transition-colors duration-500 border-b ${
        isPremium ? "border-amber-500/15 bg-zinc-950" : "border-zinc-100 bg-[#FDFBF7]"
      }`}
    >
      {isPremium ? (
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
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 pointer-events-none" />
          <div className="absolute inset-0 bg-amber-950/5 mix-blend-color-burn pointer-events-none" />
        </div>
      ) : (
        <>
          {BANNERS.map((banner, index) => (
            <div
              key={banner.src}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === currentBanner ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
          ))}

          {/* Left / Right Navigation Arrows */}
          {BANNERS.length > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous banner"
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-black/60 text-white backdrop-blur-md border border-white/20 items-center justify-center opacity-0 group-hover/hero:opacity-100 focus:opacity-100 transition-all cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next banner"
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-black/60 text-white backdrop-blur-md border border-white/20 items-center justify-center opacity-0 group-hover/hero:opacity-100 focus:opacity-100 transition-all cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Slide Indicators + Pause/Play Control */}
          {BANNERS.length > 1 && (
            <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/20 shadow-sm">
              <div className="flex items-center gap-1.5">
                {BANNERS.map((banner, index) => (
                  <button
                    key={banner.src}
                    type="button"
                    onClick={() => setCurrentBanner(index)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      index === currentBanner
                        ? "bg-white w-6"
                        : "bg-white/45 hover:bg-white/80 w-2"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play banner slideshow" : "Pause banner slideshow"}
                aria-pressed={isPaused}
                className="w-5 h-5 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <svg className="w-3 h-3 fill-current translate-x-[0.5px]" viewBox="0 0 20 20">
                    <path d="M6.3 3.8A1 1 0 004.8 4.6v10.8a1 1 0 001.5.86l9.2-5.4a1 1 0 000-1.72L6.3 3.8z" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                    <path d="M5.75 4a.75.75 0 00-.75.75v10.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V4.75a.75.75 0 00-.75-.75h-1.5zm6.5 0a.75.75 0 00-.75.75v10.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V4.75a.75.75 0 00-.75-.75h-1.5z" />
                  </svg>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
