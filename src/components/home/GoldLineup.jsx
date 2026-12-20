"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchStoreProducts, isPremiumProduct } from "@/utils/catalog";
import { GoldLineupCardSkeleton } from "@/components/ui/Skeletons";

export default function GoldLineup() {
  const scrollRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const applyProducts = (all) => {
      if (!active || !Array.isArray(all)) return;
      const premiumList = all.filter(isPremiumProduct);
      setProducts((premiumList.length > 0 ? premiumList : all).slice(0, 10));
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
  }, []);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left" ? scrollLeft - clientWidth * 0.6 : scrollLeft + clientWidth * 0.6;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-zinc-950 py-24 relative overflow-hidden border-b border-amber-500/10 w-full">
      <div className="w-full px-6 sm:px-12 lg:px-16">
        <h2 className="text-white text-3xl sm:text-4xl font-semibold tracking-tight mb-14" data-aos="fade-up">
          L'Or Celeste Lineup
        </h2>

        <div className="relative group/slider" data-aos="fade-up" data-aos-delay="150">
          <button
            onClick={() => handleScroll("left")}
            className="absolute left-0 top-[40%] -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center cursor-pointer backdrop-blur-md transition-all duration-300 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 z-30 shadow-2xl active:scale-95"
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-none pb-6 scroll-smooth w-full">
            {loading
              ? Array.from({ length: 4 }).map((_, idx) => <GoldLineupCardSkeleton key={idx} />)
              : products.map((product) => {
              const imgPath = product.image || "/gold_tall.png";
              const isJar = imgPath.includes("jar");
              const isMedium = imgPath.includes("medium");
              const isBuiltInGoldAsset =
                imgPath.includes("gold_tall") ||
                imgPath.includes("gold_medium") ||
                imgPath.includes("gold_jar");

              return (
                <Link
                  key={product.id}
                  href={`/premium/product/${product.id}`}
                  className="flex flex-col gap-5 group flex-shrink-0 w-[290px] sm:w-[360px] lg:w-[400px] cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#111] border border-zinc-900 rounded-lg overflow-hidden flex items-center justify-center p-6">
                    <span className="absolute top-5 left-5 text-[10px] text-zinc-500 tracking-widest uppercase">
                      L'OR CELESTE
                    </span>

                    <div className="relative w-full h-full">
                      <Image
                        src={imgPath}
                        alt={product.name}
                        fill
                        className="object-contain mt-[15%]"
                        sizes="380px"
                      />

                      {isBuiltInGoldAsset && (
                        <div className="absolute inset-0 flex flex-col items-center pointer-events-none">
                          <div
                            className={`absolute text-center flex flex-col items-center select-none ${
                              isJar ? "top-[48%]" : isMedium ? "top-[34%]" : "top-[28%]"
                            }`}
                          >
                            <span
                              className={`text-zinc-900/90 font-serif font-bold tracking-[0.2em] uppercase drop-shadow-xs ${
                                isJar ? "text-[6.5px]" : isMedium ? "text-[5.5px]" : "text-[5px]"
                              }`}
                            >
                              L'Or Celeste
                            </span>
                            <span className="w-8 h-[0.5px] bg-zinc-900/30 my-1" />
                            <span
                              className={`text-zinc-800/80 font-sans font-bold tracking-widest uppercase leading-tight max-w-[100px] text-center ${
                                isJar ? "text-[5.5px]" : isMedium ? "text-[4.8px]" : "text-[4.2px]"
                              }`}
                            >
                              {product.name.replace("L'Or Celeste ", "")}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between px-1">
                    <h3 className="text-zinc-100 font-medium text-base tracking-tight group-hover:text-amber-400 transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-amber-400 font-bold text-sm">₹{product.price}</span>
                  </div>
                </Link>
              );
            })}
          </div>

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
    </section>
  );
}
