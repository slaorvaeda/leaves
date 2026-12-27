"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchStoreProducts } from "@/utils/catalog";

const DEFAULT_CIRCULAR = [
  { name: "Skin Care", image: "/cat_skin.webp" },
  { name: "Hair Care", image: "/cat_hair.webp" },
  { name: "Face Care", image: "/cat_face.webp" },
  { name: "Body Care", image: "/cat_body.png" },
];

function buildCategoriesFromProducts(products, shopBase) {
  const countByCat = {};
  const imageByCat = {};
  products.forEach((p) => {
    const name = (p.category || "").trim();
    const key = name.toLowerCase();
    if (!key) return;
    countByCat[key] = (countByCat[key] || 0) + 1;
    if (!imageByCat[key] && p.image) {
      imageByCat[key] = p.image;
    }
  });

  const merged = new Map();
  DEFAULT_CIRCULAR.forEach((def) => {
    const key = def.name.toLowerCase();
    const cnt = countByCat[key];
    merged.set(key, {
      name: def.name,
      image: def.image,
      count: cnt ? `${cnt} Product${cnt > 1 ? "s" : ""}` : "Explore",
      href: `${shopBase}?category=${encodeURIComponent(def.name)}`,
    });
  });

  products.forEach((p) => {
    const name = (p.category || "").trim();
    const key = name.toLowerCase();
    if (!key || merged.has(key)) return;
    const cnt = countByCat[key];
    merged.set(key, {
      name,
      image: imageByCat[key] || "/cat_skin.webp",
      count: cnt ? `${cnt} Product${cnt > 1 ? "s" : ""}` : "Explore",
      href: `${shopBase}?category=${encodeURIComponent(name)}`,
    });
  });

  return Array.from(merged.values());
}

export default function CircularCategories({ isPremium = true }) {
  const shopBase = isPremium ? "/premium/shop" : "/shop";
  const [categories, setCategories] = useState(
    DEFAULT_CIRCULAR.map((c) => ({
      ...c,
      count: "Explore",
      href: `${shopBase}?category=${encodeURIComponent(c.name)}`,
    }))
  );

  useEffect(() => {
    let active = true;
    const applyProducts = (products) => {
      if (!active || !Array.isArray(products)) return;
      setCategories(buildCategoriesFromProducts(products, shopBase));
    };

    fetchStoreProducts({ onUpdate: applyProducts }).then(applyProducts);

    return () => {
      active = false;
    };
  }, [shopBase]);

  const waveColor = isPremium ? "text-amber-400" : "text-[#1e5f5a]/35";

  return (
    <section
      className={`py-10 sm:py-12 border-b w-full relative overflow-hidden transition-colors duration-500 ${
        isPremium
          ? "bg-zinc-950 border-amber-500/10"
          : "bg-[#FDFBF7] border-zinc-200/70"
      }`}
    >
      <div className="absolute inset-0 pointer-events-none z-0 select-none">
        <div className="absolute top-[48%] left-0 w-full opacity-90 scale-500">
          <svg viewBox="0 0 1000 100" className={`w-full h-8 fill-none stroke-current ${waveColor}`} strokeWidth="0.8">
            <path d="M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50">
              <animate
                attributeName="d"
                dur="8s"
                repeatCount="indefinite"
                values="M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50; M0,50 Q125,15 250,50 T500,85 T750,15 T1000,50; M0,50 Q125,85 250,50 T500,15 T750,85 T1000,50; M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50"
              />
            </path>
          </svg>
        </div>

        <div className="absolute top-[50%] -translate-y-1/2 left-0 w-full opacity-75 scale-500">
          <svg viewBox="0 0 1000 100" className={`w-full h-8 fill-none stroke-current ${waveColor}`} strokeWidth="0.6">
            <path d="M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50">
              <animate
                attributeName="d"
                dur="12s"
                repeatCount="indefinite"
                values="M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50; M0,50 Q125,80 250,50 T500,20 T750,80 T1000,50; M0,50 Q125,20 250,50 T500,80 T750,20 T1000,50; M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50"
              />
            </path>
          </svg>
        </div>

        <div className="absolute top-[52%] left-0 w-full opacity-80 scale-500">
          <svg viewBox="0 0 1000 100" className={`w-full h-8 fill-none stroke-current ${waveColor}`} strokeWidth="0.7">
            <path d="M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50">
              <animate
                attributeName="d"
                dur="10s"
                repeatCount="indefinite"
                values="M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50; M0,50 Q125,30 250,50 T500,70 T750,30 T1000,50; M0,50 Q125,70 250,50 T500,30 T750,70 T1000,50; M0,50 Q125,50 250,50 T500,50 T750,50 T1000,50"
              />
            </path>
          </svg>
        </div>
      </div>

      <div className="w-full px-6 sm:px-12 text-center relative z-10" data-aos="fade-up">
        <span
          className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest block mb-1.5 animate-pulse ${
            isPremium ? "text-amber-400" : "text-[#1e5f5a]"
          }`}
        >
          DISCOVER CARE
        </span>
        <h2
          className={`text-2xl sm:text-3xl font-semibold tracking-tight mb-8 sm:mb-10 ${
            isPremium ? "text-white" : "text-zinc-900"
          }`}
        >
          Shop by Category
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 lg:gap-14" data-aos="fade-up" data-aos-delay="150">
          {categories.map((cat) => (
            <Link key={cat.name} href={cat.href} className="group flex flex-col items-center justify-center">
              <div
                className={`relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border shadow-lg transition-all duration-500 cursor-pointer flex items-center justify-center ${
                  isPremium
                    ? "border-zinc-800 group-hover:border-amber-400/80 bg-zinc-900 group-hover:shadow-[0_0_25px_rgba(251,191,36,0.15)]"
                    : "border-zinc-200 group-hover:border-[#1e5f5a]/80 bg-white group-hover:shadow-[0_0_25px_rgba(30,95,90,0.15)]"
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="200px"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-300 ${
                      isPremium
                        ? "bg-black/15 group-hover:bg-black/5"
                        : "bg-black/5 group-hover:bg-black/0"
                    }`}
                  />
                </div>
              </div>

              <div className="text-center mt-3 sm:mt-4 flex flex-col gap-0.5 select-none">
                <h3
                  className={`font-medium text-sm sm:text-base transition-colors tracking-tight ${
                    isPremium
                      ? "text-zinc-100 group-hover:text-amber-400"
                      : "text-zinc-900 group-hover:text-[#1e5f5a]"
                  }`}
                >
                  {cat.name}
                </h3>
                <span className="text-zinc-500 text-[10px] sm:text-xs tracking-wider uppercase font-semibold">
                  {cat.count}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
