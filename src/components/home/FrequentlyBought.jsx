"use client";

import { useRef, useState, useEffect } from "react";
import ProductCard from "@/components/ui/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeletons";
import { fetchStoreProducts, isPremiumProduct } from "@/utils/catalog";

export default function FrequentlyBought({ isPremium }) {
  const scrollRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const applyProducts = (all) => {
      if (!active || !Array.isArray(all)) return;
      const pool = isPremium ? all : all.filter((p) => !isPremiumProduct(p));
      const facialPouches = pool.filter((p) => {
        const lower = (p.name || "").toLowerCase();
        return lower.includes("facial") && lower.includes("pouch");
      });
      const list = facialPouches.length > 0 ? facialPouches : (pool.length > 0 ? pool : all).slice(0, 8);
      setProducts(list);
      setLoading(false);
    };

    fetchStoreProducts({ onUpdate: applyProducts })
      .then(applyProducts)
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isPremium]);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left" ? scrollLeft - clientWidth * 0.6 : scrollLeft + clientWidth * 0.6;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section
      className={`py-2 transition-colors duration-500 relative overflow-hidden ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16">
        <div
          className={`border-b pb-2 mb-2 ${
            isPremium ? "border-zinc-800" : "border-zinc-200"
          }`}
          data-aos="fade-up"
        >
          <h2
            className={`text-3xl sm:text-4xl font-semibold tracking-tight transition-colors duration-500 ${
              isPremium ? "text-white" : "text-zinc-900"
            }`}
          >
            Frequently Bought
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-2">
            Trusted customer favorites added to routines every single day.
          </p>
        </div>

        <div className="relative group/slider" data-aos="fade-up" data-aos-delay="150">
          <button
            onClick={() => handleScroll("left")}
            className={`absolute left-0 top-[40%] -translate-y-1/2 w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer backdrop-blur-md transition-all duration-300 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 z-30 shadow-2xl active:scale-95 ${
              isPremium
                ? "bg-zinc-900/80 hover:bg-zinc-900 border-zinc-800 text-white"
                : "bg-white/80 hover:bg-white border-zinc-200 text-zinc-800"
            }`}
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div ref={scrollRef} className="flex items-stretch gap-4 overflow-x-auto scrollbar-none pb-6 scroll-smooth w-full">
            {loading
              ? Array.from({ length: 5 }).map((_, idx) => (
                  <div key={idx} className="flex-shrink-0 w-[240px] sm:w-[285px] lg:w-[320px]">
                    <ProductCardSkeleton isPremium={isPremium} />
                  </div>
                ))
              : products.map((product) => (
                  <div key={product.id} className="flex-shrink-0 w-[240px] sm:w-[285px] lg:w-[320px]">
                    <ProductCard product={product} isPremium={isPremium} />
                  </div>
                ))}
          </div>

          <button
            onClick={() => handleScroll("right")}
            className={`absolute right-0 top-[40%] -translate-y-1/2 w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer backdrop-blur-md transition-all duration-300 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 z-30 shadow-2xl active:scale-95 ${
              isPremium
                ? "bg-zinc-900/80 hover:bg-zinc-900 border-zinc-800 text-white"
                : "bg-white/80 hover:bg-white border-zinc-200 text-zinc-800"
            }`}
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
