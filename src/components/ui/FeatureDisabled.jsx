"use client";

import Link from "next/link";

export default function FeatureDisabled({ title, description, isPremium = false }) {
  return (
    <div
      className={`min-h-[65vh] flex flex-col items-center justify-center px-6 text-center gap-4 transition-colors duration-500 ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="text-xs sm:text-sm text-zinc-500 max-w-md">{description}</p>
      <Link
        href={isPremium ? "/premium/shop" : "/shop"}
        className={`mt-2 px-7 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors ${
          isPremium
            ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
            : "bg-[#1e5f5a] text-white hover:bg-[#174a46]"
        }`}
      >
        Explore Shop
      </Link>
    </div>
  );
}
