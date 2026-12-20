"use client";

import Image from "next/image";

export default function PartnerBrands({ isPremium }) {
  const BRANDS = [
    { name: "Amazon", src: "/amazon.png", widthClass: "w-36 sm:w-40" },
    { name: "Flipkart", src: "/flipkart.png", widthClass: "w-36 sm:w-40" },
    { name: "Blinkit", src: "/blinkit.png", widthClass: "w-36 sm:w-40", hidden: true },
    { name: "Nykaa", src: "/nykaa.svg", widthClass: "w-28 sm:w-32", hidden: true },
  ];

  return (
    <section className={`py-12 border-t border-b transition-colors duration-500 relative overflow-hidden ${isPremium
        ? "bg-zinc-950/40 border-zinc-900 text-zinc-400"
        : "bg-white border-zinc-100 text-zinc-500"
      }`}>
      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-4 lg:gap-6" data-aos="fade-up">

        {/* Title Block */}
        <div className="flex-shrink-0 text-center md:text-left select-none">
          <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest ${isPremium ? "text-amber-400/80" : "text-orange-600/80"
            }`}>
            Available On
          </span>
          <h3 className={`text-sm sm:text-base font-semibold mt-0.5 tracking-tight transition-colors duration-500 ${isPremium ? "text-zinc-300" : "text-zinc-800"
            }`}>
            Our Trusted Retail Partners
          </h3>
        </div>

        {/* Brand Logos Row */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {BRANDS.filter((brand) => !brand.hidden).map((brand) => (
            <div
              key={brand.name}
              className={`relative ${brand.widthClass} h-12 sm:h-14 transition-all duration-300 hover:scale-105 cursor-pointer`}
            >
              <Image
                src={brand.src}
                alt={brand.name}
                fill
                sizes="150px"
                className={`object-contain transition-all duration-300 ${isPremium
                    ? "grayscale brightness-[0.85] sepia saturate-[2.2] hue-rotate-[15deg] opacity-75 hover:opacity-100"
                    : "grayscale opacity-60 hover:grayscale-0 hover:opacity-100"
                  }`}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
