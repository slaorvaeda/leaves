"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandBadgesGrid } from "@/components/home/BrandBadges";

/**
 * Combined botanical certifications & full-width product showcase banner.
 */
export default function AboutStorySplit({ isPremium = false }) {
  return (
    <section
      id="about"
      className={`w-full py-10 sm:py-6 border-y transition-colors duration-500 ${
        isPremium
          ? "bg-zinc-950 border-zinc-800/80 text-white"
          : "bg-white border-[#E2E1C8] text-zinc-900"
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16 space-y-6">
        {/* Top Row: Hand-Drawn Botanical Trust Badges */}
        <div
          className={isPremium ? "border-zinc-800/80" : "border-[#E2E1C8]"}
          data-aos="fade-up"
        >
          <BrandBadgesGrid isPremium={isPremium} />
        </div>

        {/* Bottom Row: Full-Width Leaves Korean Glass Skin & Algae Product Lineup Banner */}
        <Link
          href={isPremium ? "/premium/shop" : "/shop"}
          aria-label="Explore Leaves Herbal Korean Glass Skin & Salon Range"
          data-aos="fade-up"
          data-aos-delay="100"
          className={`group block relative w-full rounded-3xl overflow-hidden border transition-all duration-500 ${
            isPremium
              ? "border-zinc-800 shadow-xl hover:border-amber-400/50"
              : "border-zinc-200/80 shadow-xs hover:border-zinc-300"
          }`}
        >
          <Image
            src="/about-range-banner.webp"
            alt="Leaves Herbal Korean Glass Skin Rice Water Facial Kit, Shiner Bleach, Bleach Cream, Mani-Pedi-Cure & Algae Mask Range"
            width={2000}
            height={857}
            className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
            sizes="(max-width: 768px) 100vw, 92vw"
          />
        </Link>
      </div>
    </section>
  );
}
