"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { FEATURES } from "@/config/features";

function RelatedRecommendationCard({ product, isPremium }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  const isWishlisted = isInWishlist(product.id);
  const productLink = isPremium ? `/premium/product/${product.id}` : `/product/${product.id}`;
  const isOutOfStock = product.stock !== undefined && Number(product.stock) <= 0;
  const priceText = `₹${Number(product.numericPrice ?? product.price ?? 0).toFixed(0)}`;

  return (
    <div className="flex flex-col gap-3 group/rec">
      {/* Visual Card */}
      <div
        className={`relative w-full aspect-square rounded-2xl overflow-hidden border transition-all duration-300 ${
          isPremium
            ? "bg-zinc-900/70 border-zinc-800 hover:border-amber-400/40"
            : "bg-[#f4f4f4] border-zinc-200/80 hover:border-[#1e5f5a]/40 shadow-xs"
        }`}
      >
        <Link href={productLink} className="absolute inset-0 z-0 flex items-center justify-center p-5 pt-12">
          <div className="relative w-full h-full">
            <Image
              src={product.image || product.imageUrl || "/prod_ceramide.png"}
              alt={product.name}
              fill
              className="object-contain transition-transform duration-500 group-hover/rec:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
          </div>
        </Link>

        {/* Top-Left Editorial Title Badge */}
        <Link
          href={productLink}
          className="absolute top-3.5 left-4 right-14 z-10"
        >
          <span
            className={`inline-block text-xs sm:text-sm font-bold uppercase tracking-wide line-clamp-1 px-2.5 py-1 rounded-full backdrop-blur-xs ${
              isPremium
                ? "bg-zinc-950/75 text-white"
                : "bg-white/90 text-zinc-900 shadow-2xs"
            }`}
          >
            {product.name}
          </span>
        </Link>

        {/* Top-Right Wishlist Button */}
        {FEATURES.wishlist && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            aria-label={`Toggle wishlist for ${product.name}`}
            className={`absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full flex items-center justify-center border shadow-xs transition-all active:scale-90 cursor-pointer ${
              isPremium
                ? "bg-zinc-950/85 border-zinc-700 text-zinc-300 hover:text-amber-400"
                : "bg-white/95 border-zinc-200 text-zinc-600 hover:text-red-500"
            }`}
          >
            <svg
              className={`w-4 h-4 ${
                isWishlisted
                  ? isPremium
                    ? "fill-amber-400 text-amber-400"
                    : "fill-red-500 text-red-500"
                  : "fill-none"
              }`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Bottom Dual Action Pills */}
      <div className="flex items-center gap-2.5">
        <Link
          href={productLink}
          className={`px-5 h-10 rounded-full inline-flex items-center justify-center text-xs sm:text-sm font-semibold transition-colors ${
            isPremium
              ? "bg-zinc-900 border border-zinc-700 text-amber-400 hover:border-amber-400"
              : "bg-[#1e5f5a] text-white hover:bg-[#164a46]"
          }`}
        >
          {priceText}
        </Link>

        {FEATURES.cart ? (
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => !isOutOfStock && addToCart(product, 1)}
            className={`flex-1 h-10 px-4 rounded-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              isPremium
                ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                : "bg-[#1e5f5a] text-white hover:bg-[#164a46]"
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        ) : (
          <Link
            href={productLink}
            className={`flex-1 h-10 px-4 rounded-full inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold transition-all ${
              isPremium
                ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                : "bg-[#1e5f5a] text-white hover:bg-[#164a46]"
            }`}
          >
            <span>View Details</span>
            <span>→</span>
          </Link>
        )}
      </div>
    </div>
  );
}

/**
 * 3-card "You may also like" editorial grid with centered Shop All CTA.
 */
export default function RelatedProductsSection({ products, isPremium = false }) {
  if (!Array.isArray(products) || products.length === 0) return null;

  return (
    <section
      className={`mt-16 sm:mt-24 pt-12 border-t ${
        isPremium ? "border-zinc-800" : "border-zinc-200/80"
      }`}
    >
      <h2
        className={`text-2xl sm:text-3xl font-semibold tracking-tight mb-8 ${
          isPremium ? "text-white" : "text-zinc-900"
        }`}
      >
        You may also like
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.slice(0, 3).map((related) => (
          <RelatedRecommendationCard
            key={related.id}
            product={related}
            isPremium={isPremium}
          />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <Link
          href={isPremium ? "/premium/shop" : "/shop"}
          className={`px-9 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
            isPremium
              ? "border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-zinc-950"
              : "border-[#1e5f5a] text-[#1e5f5a] hover:bg-[#1e5f5a] hover:text-white"
          }`}
        >
          Shop All
        </Link>
      </div>
    </section>
  );
}
