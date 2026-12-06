"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchStoreCategories, fetchStoreProducts } from "@/utils/catalog";

const DEFAULT_CATEGORIES = [
  { name: "Skin Care", src: "/cat_skin.png", badge: "Botanicals", delay: "0" },
  { name: "Body Care", src: "/cat_body.png", badge: "Hydration", delay: "100" },
  { name: "Manicure & Pedicure", src: "/cat_nail.png", badge: "Nail Care", delay: "200" },
  { name: "Hair Care", src: "/cat_hair.png", badge: "Nourish", delay: "300" },
  { name: "Essential Oils", src: "/cat_oils.png", badge: "Aroma", delay: "400" },
];

export default function Categories({ isPremium }) {
  const [categories, setCategories] = useState(
    DEFAULT_CATEGORIES.map((c) => ({
      ...c,
      count: "Explore",
      href: `/shop?category=${encodeURIComponent(c.name)}`,
    }))
  );

  useEffect(() => {
    Promise.all([fetchStoreCategories(), fetchStoreProducts()]).then(([dbCats, products]) => {
      const countByCat = {};
      products.forEach((p) => {
        const key = (p.category || "").trim().toLowerCase();
        if (key) countByCat[key] = (countByCat[key] || 0) + 1;
      });

      const mergedMap = new Map();
      DEFAULT_CATEGORIES.forEach((def, idx) => {
        const key = def.name.toLowerCase();
        const cnt = countByCat[key];
        mergedMap.set(key, {
          name: def.name,
          src: def.src,
          badge: def.badge,
          delay: String(idx * 100),
          count: cnt ? `${cnt} Product${cnt > 1 ? "s" : ""}` : "Explore",
          href: `/shop?category=${encodeURIComponent(def.name)}`,
        });
      });

      if (Array.isArray(dbCats)) {
        dbCats.forEach((c) => {
          const name = (c.name || "").trim();
          if (!name) return;
          const key = name.toLowerCase();
          const cnt = countByCat[key];
          if (mergedMap.has(key)) {
            const existing = mergedMap.get(key);
            if (c.imageUrl) existing.src = c.imageUrl;
            if (cnt) existing.count = `${cnt} Product${cnt > 1 ? "s" : ""}`;
          } else {
            mergedMap.set(key, {
              name,
              src: c.imageUrl || "/cat_skin.png",
              badge: "Collection",
              delay: String(mergedMap.size * 100),
              count: cnt ? `${cnt} Product${cnt > 1 ? "s" : ""}` : "Explore",
              href: `/shop?category=${encodeURIComponent(name)}`,
            });
          }
        });
      }

      setCategories(Array.from(mergedMap.values()));
    });
  }, []);

  return (
    <section className="py-24 bg-[#FDFBF7] transition-colors duration-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3.5 mb-16" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Botanical Collections
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900">
            Explore by Category
          </h2>
          <div className="w-16 h-0.5 bg-orange-600 mx-auto rounded-full mt-1" />
          <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
            Discover customized care solutions tailored specifically to help restore, hydrate, and enhance your body's natural youthfulness.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12 pb-12">
          {categories.map((cat, idx) => (
            <div
              key={cat.name}
              className={`transition-transform duration-500 ${
                idx % 2 === 1 ? "lg:translate-y-6" : ""
              }`}
              data-aos="fade-up"
              data-aos-delay={cat.delay}
            >
              <Link
                href={isPremium ? `/premium${cat.href}` : cat.href}
                className="group relative block rounded-2xl overflow-hidden bg-zinc-100 shadow-md h-[380px] sm:h-[430px] lg:h-[460px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2"
              >
                <Image
                  src={cat.src}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent transition-opacity duration-300 group-hover:opacity-85" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest bg-orange-600/90 text-white px-3 py-1 rounded-full w-max mb-3.5 shadow-sm">
                    {cat.badge}
                  </span>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300/80">
                    {cat.count}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white tracking-tight leading-tight">
                    {cat.name}
                  </h3>

                  <div className="mt-4 pt-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-400 group-hover:text-white transition-colors">
                    <span>Browse Range</span>
                    <svg
                      className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover:translate-x-1.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
