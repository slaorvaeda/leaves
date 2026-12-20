"use client";

import Link from "next/link";
import ShopProductCard from "@/components/shop/ShopProductCard";

/**
 * "You may also like" section styled with the Leaves shop card grid and Shop All CTA.
 */
export default function RelatedProductsSection({ products, isPremium = false }) {
  if (!Array.isArray(products) || products.length === 0) return null;

  return (
    <section
      className={`mt-16 sm:mt-24 pt-12 border-t transition-colors duration-500 ${
        isPremium ? "border-zinc-800" : "border-zinc-200"
      }`}
    >
      <div
        className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-6 mb-8 ${
          isPremium ? "border-zinc-800" : "border-zinc-200"
        }`}
      >
        <div>
          <h2
            className={`text-2xl sm:text-3xl font-semibold tracking-tight ${
              isPremium ? "text-white" : "text-zinc-900"
            }`}
          >
            You May Also Like
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1.5">
            Complementary botanical treatments curated for your routine.
          </p>
        </div>

        <Link
          href={isPremium ? "/premium/shop" : "/shop"}
          className={`self-start sm:self-auto px-6 py-2 rounded-full text-xs font-semibold border transition-all ${
            isPremium
              ? "border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-zinc-950"
              : "border-[#1e5f5a] text-[#1e5f5a] hover:bg-[#1e5f5a] hover:text-white"
          }`}
        >
          Shop All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.slice(0, 4).map((related) => (
          <ShopProductCard
            key={related.id}
            product={related}
            isPremium={isPremium}
          />
        ))}
      </div>
    </section>
  );
}
