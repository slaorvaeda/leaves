"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandBadgesGrid } from "@/components/home/BrandBadges";

/**
 * Combined botanical certifications & editorial About Leaves split section.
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
      <div className="w-full px-6 sm:px-12 lg:px-16 space-y-4">
        {/* Top Row: Hand-Drawn Botanical Trust Badges */}
        <div
          className={` ${
            isPremium ? "border-zinc-800/80" : "border-[#E2E1C8]"
          }`}
          data-aos="fade-up"
        >
          <BrandBadgesGrid isPremium={isPremium} />
        </div>

        {/* Bottom Row: 100% Botanical Base Image + About Leaves Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6" data-aos="fade-up" data-aos-delay="100">
          {/* Botanical Image Card */}
          <div
            className={`relative rounded-3xl overflow-hidden min-h-[340px] sm:min-h-[380px] border ${
              isPremium
                ? "border-zinc-800 shadow-xl"
                : "border-zinc-200/80 shadow-xs"
            }`}
          >
            <Image
              src="/hero-skincare.png"
              alt="Botanical skincare formulation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-5 py-2 text-white text-[11px] font-semibold tracking-[0.2em] uppercase">
                100% Botanical Base
              </div>
            </div>
          </div>

          {/* Story Card */}
          <div
            className={`rounded-3xl p-8 sm:p-12 flex flex-col justify-between min-h-[340px] sm:min-h-[380px] border ${
              isPremium
                ? "bg-zinc-900/90 border-zinc-800"
                : "bg-[#FDFBF7] border-zinc-200/80 shadow-xs"
            }`}
          >
            <div>
              <span
                className={`block text-[10px] font-bold tracking-[0.22em] uppercase mb-3 ${
                  isPremium ? "text-amber-400" : "text-orange-600"
                }`}
              >
                About Leaves
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.06]">
                Rooted in nature.
                <br />
                <span className={`font-serif font-normal text-4xl sm:text-5xl ${isPremium ? "text-amber-400" : "text-orange-600"}`}>
                  Made for you.
                </span>
              </h2>
              <p
                className={`mt-5 text-xs sm:text-sm leading-relaxed max-w-md ${
                  isPremium ? "text-zinc-300" : "text-zinc-600"
                }`}
              >
                We believe good skincare begins with a simple idea: care for your skin without complicating your day. Inspired by nature, Colorier Leaves turns everyday beauty &amp; salon care into a quiet ritual.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href={isPremium ? "/premium/shop" : "/shop"}
                className={`inline-flex items-center gap-3 text-xs font-semibold pl-5 pr-2 py-2 rounded-full transition-all ${
                  isPremium
                    ? "bg-amber-400 hover:bg-amber-500 text-zinc-950"
                    : "bg-zinc-900 hover:bg-orange-600 text-white"
                }`}
              >
                <span>Discover our story</span>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    isPremium ? "bg-zinc-950 text-amber-400" : "bg-white text-zinc-900"
                  }`}
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
