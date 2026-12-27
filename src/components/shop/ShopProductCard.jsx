"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { FEATURES } from "@/config/features";
import { buildProductEnquiryUrl } from "@/utils/enquiry";

export default function ShopProductCard({ product, isPremium }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = isInWishlist(product.id);
  const productLink = isPremium ? `/premium/product/${product.id}` : `/product/${product.id}`;
  const secondaryImage =
    Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : null;
  const isOutOfStock = product.stock !== undefined && Number(product.stock) <= 0;

  const numericPrice = Number(product.numericPrice ?? product.price ?? 0);
  const numericMrp = product.mrp ? Number(product.mrp) : 0;
  const hasDiscount = numericMrp > numericPrice && numericPrice > 0;
  const discountPct = hasDiscount
    ? Math.round(((numericMrp - numericPrice) / numericMrp) * 100)
    : 0;

  const badgeLabel = hasDiscount
    ? `${discountPct}% off`
    : Array.isArray(product.marks) && product.marks.length > 0
      ? product.marks[0].name
      : product.tag || null;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="h-full flex flex-col gap-2.5 group/card">
      {/* Image Card */}
      <div
        className={`relative w-full aspect-[4/4] rounded-3xl overflow-hidden flex items-center justify-center shrink-0 transition-colors duration-300 border-1 border-zinc-300 border-dashed mt-5 ${
          isPremium
            ? "bg-zinc-900/60 border border-zinc-800"
            : "bg-[#ffffff]"
        }`}
      >
        <Link href={productLink} className="absolute inset-0 z-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            <Image
              src={product.image || product.imageUrl || "/prod_ceramide.png"}
              alt={product.name}
              fill
              className={`object-contain transition-opacity duration-300 ${
                secondaryImage ? "group-hover/card:opacity-0" : ""
              }`}
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
            {secondaryImage && (
              <Image
                src={secondaryImage}
                alt={`${product.name} preview`}
                fill
                className="object-contain opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            )}
          </div>
        </Link>

        {/* Top-left discount / tag pill */}
        {badgeLabel && (
          <span
            className={`absolute top-3 left-3 z-10 text-[11px] font-semibold px-3 py-1 rounded-full select-none shadow-xs ${
              isPremium
                ? "bg-amber-400 text-zinc-950"
                : "bg-[#1e5f5a] text-white"
            }`}
          >
            {badgeLabel}
          </span>
        )}

        {/* Top-right floating action buttons */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          {FEATURES.wishlist && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition-all duration-200 cursor-pointer active:scale-90 ${
              isPremium
                ? "bg-zinc-950/85 hover:bg-zinc-900 border-zinc-700 text-zinc-300"
                : "bg-white/95 hover:bg-white border-zinc-200/80 text-zinc-700"
            }`}
            aria-label="Toggle wishlist"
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

          <Link
            href={productLink}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition-all duration-200 opacity-95 sm:opacity-0 sm:group-hover/card:opacity-100 ${
              isPremium
                ? "bg-zinc-950/85 hover:bg-zinc-900 border-zinc-700 text-zinc-300 hover:text-amber-400"
                : "bg-white/95 hover:bg-white border-zinc-200/80 text-zinc-700 hover:text-[#1e5f5a]"
            }`}
            aria-label={`View ${product.name}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </Link>

          {FEATURES.cart && (
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isOutOfStock}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed opacity-95 sm:opacity-0 sm:group-hover/card:opacity-100 ${
              justAdded
                ? isPremium
                  ? "bg-amber-400 border-amber-400 text-zinc-950 !opacity-100"
                  : "bg-[#1e5f5a] border-[#1e5f5a] text-white !opacity-100"
                : isPremium
                  ? "bg-zinc-950/85 hover:bg-zinc-900 border-zinc-700 text-zinc-300 hover:text-amber-400"
                  : "bg-white/95 hover:bg-white border-zinc-200/80 text-zinc-700 hover:text-[#1e5f5a]"
            }`}
            aria-label={isOutOfStock ? "Out of stock" : `Add ${product.name} to cart`}
          >
            {justAdded ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            )}
          </button>
          )}
        </div>

        {isOutOfStock && (
          <div className="absolute bottom-3 left-3 right-3 text-center py-1 rounded-md bg-zinc-950/75 text-white text-[10px] font-semibold uppercase tracking-wider">
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Meta */}
      <div className="flex-1 flex flex-col gap-1 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-zinc-500 truncate">
            {product.category || "Skin Care"}
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold shrink-0">
            <svg className="w-3.5 h-3.5 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className={isPremium ? "text-zinc-200" : "text-zinc-800"}>
              {Number(product.rating || 4.8).toFixed(1)}
            </span>
          </span>
        </div>

        <Link href={productLink}>
          <h3
            className={`font-semibold text-sm sm:text-base tracking-tight line-clamp-1 transition-colors ${
              isPremium
                ? "text-zinc-100 group-hover/card:text-amber-400"
                : "text-zinc-900 group-hover/card:text-[#1e5f5a]"
            }`}
          >
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between gap-2 mt-auto pt-1">
          <div className="flex items-baseline gap-2">
            <span className={`text-sm sm:text-base font-bold ${isPremium ? "text-amber-400" : "text-zinc-900"}`}>
              ₹{numericPrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-zinc-400 line-through">
                ₹{numericMrp.toFixed(2)}
              </span>
            )}
          </div>

          <a
            href={buildProductEnquiryUrl(product, isPremium)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            title="Enquire on WhatsApp"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className={`h-7 px-3 rounded-full text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-all active:scale-95 shadow-2xs shrink-0 ${
              isPremium
                ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                : "bg-zinc-900 text-white hover:bg-orange-600"
            }`}
          >
            <svg className="w-3 h-3 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.82.49 3.59 1.42 5.14L2 22l5-1.31A9.97 9.97 0 0012.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.79 14.12c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.25-4.79-4.18-4.93-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.32-.3.5-.14.17-.3.38-.43.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z" />
            </svg>
            <span>Enquiry</span>
          </a>
        </div>
      </div>
    </div>
  );
}
