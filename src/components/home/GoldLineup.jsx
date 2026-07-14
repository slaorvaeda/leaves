"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const PRODUCTS = [
  {
    id: 101,
    name: "L'Or Celeste Exfoliating Cleanser",
    price: "₹110.00",
    image: "/gold_tall.png",
    isTall: true,
  },
  {
    id: 102,
    name: "L'Or Celeste Essence",
    price: "₹210.00",
    image: "/gold_tall.png",
    isTall: true,
  },
  {
    id: 103,
    name: "L'Or Celeste Anti-Aging Serum",
    price: "₹610.00",
    image: "/gold_medium.png",
    isMedium: true,
  },
  {
    id: 104,
    name: "L'Or Celeste Day Cream",
    price: "₹340.00",
    image: "/gold_jar.png",
    isJar: true,
  },
  {
    id: 105,
    name: "L'Or Celeste Night Cream",
    price: "₹440.00",
    image: "/gold_jar.png",
    isJar: true,
  },
  {
    id: 106,
    name: "L'Or Celeste Lip Hydrator",
    price: "₹95.00",
    image: "/gold_medium.png",
    isMedium: true,
  },
  {
    id: 107,
    name: "L'Or Celeste Gold Body Oil",
    price: "₹450.00",
    image: "/gold_tall.png",
    isTall: true,
  },
  {
    id: 108,
    name: "L'Or Celeste Rejuvenating Eye Mask",
    price: "₹280.00",
    image: "/gold_jar.png",
    isJar: true,
  },
];

export default function GoldLineup() {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth * 0.6
        : scrollLeft + clientWidth * 0.6;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-zinc-950 py-24 relative overflow-hidden border-b border-amber-500/10 w-full">
      <div className="w-full px-6 sm:px-12 lg:px-16">
        
        {/* Title */}
        <h2 className="text-white text-3xl sm:text-4xl font-semibold tracking-tight mb-14" data-aos="fade-up">
          L'Or Celeste Lineup
        </h2>

        {/* Product Cards Row Slider */}
        <div className="relative group/slider" data-aos="fade-up" data-aos-delay="150">
          
          {/* Left Arrow Button */}
          <button
            onClick={() => handleScroll("left")}
            className="absolute left-0 top-[40%] -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center cursor-pointer backdrop-blur-md transition-all duration-300 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 z-30 shadow-2xl active:scale-95"
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Slider Container */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-none pb-6 scroll-smooth w-full"
          >
            {PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href={`/premium/product/${product.id}`}
                className="flex flex-col gap-5 group flex-shrink-0 w-[290px] sm:w-[360px] lg:w-[400px] cursor-pointer"
              >
                
                {/* Image Container with Custom Overlays */}
                <div className="relative aspect-[3/4] w-full bg-[#111] border border-zinc-900 rounded-lg overflow-hidden flex items-center justify-center p-6">
                  {/* Small top label */}
                  <span className="absolute top-5 left-5 text-[10px] text-zinc-500 tracking-widest uppercase">
                    L'OR CELESTE
                  </span>

                  {/* Render Product Image */}
                  <div className="relative w-[110%] h-[100%] scale-130 transition-transform duration-500 group-hover:scale-150">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain mt-[15%]"
                      sizes="380px"
                    />

                    {/* TEXT & LABELS OVERLAY PRINTED DIRECTLY ON GOLD BOTTLES */}
                    <div className="absolute inset-0 flex flex-col items-center pointer-events-none">
                      
                      {/* DÉVOUÉ DE NATURE LOGO */}
                      <div className={`absolute text-center flex flex-col items-center select-none ${
                        product.isJar ? "top-[48%]" : product.isMedium ? "top-[34%]" : "top-[28%]"
                      }`}>
                        <span className="text-[8px] sm:text-[9.5px] font-black text-zinc-950/80 tracking-widest leading-none">
                          DÉVOUÉ
                        </span>
                        <span className="text-[4.5px] sm:text-[5.5px] text-zinc-900/70 tracking-widest leading-none font-bold mt-0.5">
                          DE NATURE
                        </span>
                      </div>

                      {/* 24K Pure Gold border label */}
                      <div className={`absolute border border-zinc-950/45 px-1 py-0.5 text-[4px] sm:text-[5px] text-zinc-900/80 font-extrabold uppercase tracking-widest scale-[0.8] ${
                        product.isJar ? "bottom-[22%]" : product.isMedium ? "bottom-[18%]" : "bottom-[16%]"
                      }`}>
                        24K Pure Gold
                      </div>

                      {/* Winner Award Wreath logo */}
                      <div className={`absolute flex flex-col items-center text-center opacity-75 scale-[0.65] sm:scale-[0.75] ${
                        product.isJar 
                          ? "top-[32%] right-[1%]" 
                          : product.isMedium 
                            ? "bottom-[12%] right-[1%]" 
                            : "bottom-[10%] right-[3%]"
                      }`}>
                        <svg className="w-5 h-5 text-zinc-950/70 fill-current" viewBox="0 0 24 24">
                          <path d="M12 21a9 9 0 0 1-6-2.25c-.2-.17-.23-.47-.06-.67.17-.2.47-.23.67-.06A8 8 0 0 0 12 20a8 8 0 0 0 5.4-2 1 1 0 1 1 1.2 1.6A9 9 0 0 1 12 21zm-6-4.5a7 7 0 0 1-1.4-2.5c-.1-.23.02-.5.25-.6.23-.1.5.02.6.25a6 6 0 0 0 1.2 2.1c.17.2.14.5-.06.67-.18.15-.43.15-.6 0zm12 0c-.17.15-.42.15-.6 0-.2-.17-.23-.48-.06-.68a6 6 0 0 0 1.2-2.1c.1-.23.37-.35.6-.25.23.1.35.37.25.6a7 7 0 0 1-1.4 2.45z" />
                        </svg>
                        <span className="text-[3px] font-black text-zinc-950/80 uppercase tracking-widest leading-none mt-0.5">Winner</span>
                        <span className="text-[2.5px] font-extrabold text-zinc-900/70 uppercase tracking-widest leading-none">2025</span>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Info and Price below */}
                <div className="flex flex-col gap-1.5 px-1">
                  <h3 className="text-zinc-100 text-sm sm:text-base font-medium tracking-tight line-clamp-1 group-hover:text-amber-400 transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-zinc-400 text-xs sm:text-sm font-semibold">
                    {product.price}
                  </span>
                </div>

              </Link>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => handleScroll("right")}
            className="absolute right-0 top-[40%] -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center cursor-pointer backdrop-blur-md transition-all duration-300 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 z-30 shadow-2xl active:scale-95"
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

        </div>

      </div>
      
      {/* Hide scrollbar utility styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
