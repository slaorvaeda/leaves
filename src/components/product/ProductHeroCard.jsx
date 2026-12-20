"use client";

import Image from "next/image";
import { FEATURES } from "@/config/features";

function getConciseSubtitle(product) {
  if (product?.metadata?.subtitle) return product.metadata.subtitle;
  const rawDesc = (product?.desc || product?.description || "").trim();
  if (!rawDesc) return "";
  const firstSentence = rawDesc.split(/[.!?]/)[0]?.trim();
  if (!firstSentence || firstSentence.length > 90) return "";
  return firstSentence;
}

/**
 * Elevated split hero card featuring product gallery with floating vertical thumbnails
 * on the left and rating, pricing, variant pills, and purchase controls on the right.
 */
export default function ProductHeroCard({
  product,
  allImages,
  displayImage,
  onSelectImage,
  displayPrice,
  availableStock,
  isOutOfStock,
  selectedOptions,
  onSelectOption,
  quantity,
  onIncrementQty,
  onDecrementQty,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  isPremium = false,
}) {
  const numericPrice = Number(displayPrice ?? 0);
  const numericMrp = product?.mrp ? Number(product.mrp) : 0;
  const hasDiscount = numericMrp > numericPrice && numericPrice > 0;
  const ratingValue = Number(product?.rating || 4.8);
  const subtitle = getConciseSubtitle(product);
  const fullDesc = (product?.desc || product?.description || "").trim();

  return (
    <section
      className={`rounded-3xl overflow-hidden border transition-colors duration-500 ${
        isPremium
          ? "bg-zinc-900/80 border-zinc-800 shadow-2xl"
          : "bg-white border-zinc-200/80 shadow-[0_18px_50px_-24px_rgba(24,24,27,0.16)]"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Product Image Stage with Floating Vertical Thumbnails */}
        <div
          className={`lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] flex items-center justify-center p-6 sm:p-10 ${
            isPremium ? "bg-zinc-950/70" : "bg-[#f4f4f4]"
          }`}
        >
          {/* Floating Top-Left Thumbnail Strip */}
          {allImages.length > 1 && (
            <div className="absolute top-4 left-4 z-20 flex flex-row sm:flex-col gap-2 max-w-[calc(100%-5rem)] sm:max-h-[calc(100%-2rem)] overflow-x-auto sm:overflow-y-auto scrollbar-none p-1">
              {allImages.map((img, idx) => {
                const isActive = displayImage === img;
                return (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => onSelectImage(img)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-xl overflow-hidden border transition-all cursor-pointer backdrop-blur-xs ${
                      isActive
                        ? isPremium
                          ? "border-amber-400 ring-2 ring-amber-400/50 bg-zinc-900"
                          : "border-[#1e5f5a] ring-2 ring-[#1e5f5a]/30 bg-white"
                        : isPremium
                          ? "border-zinc-700/80 bg-zinc-900/75 hover:border-zinc-500"
                          : "border-white/90 bg-white/85 hover:border-[#1e5f5a]/50 shadow-xs"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Top-Right Wishlist Button */}
          {FEATURES.wishlist && (
            <button
              type="button"
              onClick={onToggleWishlist}
              aria-label="Toggle wishlist"
              className={`absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center border transition-all shadow-sm active:scale-90 cursor-pointer ${
                isPremium
                  ? "bg-zinc-900/90 hover:bg-zinc-900 border-zinc-700 text-zinc-300 hover:text-amber-400"
                  : "bg-white/90 hover:bg-white border-zinc-200 text-zinc-600 hover:text-red-500"
              }`}
            >
              <svg
                className={`w-5 h-5 transition-transform duration-300 ${
                  isWishlisted
                    ? isPremium
                      ? "fill-current text-amber-400 scale-110"
                      : "fill-current text-red-500 scale-110"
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

          {/* Exact Uncropped Product Image */}
          <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[440px]">
            <Image
              src={displayImage}
              alt={product.name}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Right: Editorial Details & Purchase Panel */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-5">
          {/* Rating + Reviews + Category Eyebrow */}
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-0.5" aria-label={`Rated ${ratingValue} out of 5`}>
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3.5 h-3.5 fill-current ${
                      i < Math.floor(ratingValue)
                        ? isPremium
                          ? "text-amber-400"
                          : "text-zinc-900"
                        : isPremium
                          ? "text-zinc-700"
                          : "text-zinc-200"
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className={`text-xs font-medium ${isPremium ? "text-zinc-300" : "text-zinc-600"}`}>
                {product.reviews || "120"} reviews
              </span>
              <span
                className={`ml-auto text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                  isOutOfStock
                    ? "bg-red-500/10 text-red-500"
                    : isPremium
                      ? "bg-amber-400/15 text-amber-400"
                      : "bg-[#1e5f5a]/10 text-[#1e5f5a]"
                }`}
              >
                {isOutOfStock ? "Out of Stock" : `${availableStock} in stock`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                  isPremium ? "text-amber-400" : "text-[#1e5f5a]"
                }`}
              >
                {product.tag || product.category}
              </span>
              {Array.isArray(product.marks) &&
                product.marks.map((mark) => (
                  <span
                    key={mark.id || mark.name}
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: `${mark.color || "#1e5f5a"}15`,
                      borderColor: `${mark.color || "#1e5f5a"}40`,
                      color: mark.color || "#1e5f5a",
                    }}
                  >
                    {mark.name}
                  </span>
                ))}
            </div>
          </div>

          {/* Product Heading & Subtitle */}
          <div>
            <h1
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-tight ${
                isPremium ? "text-white" : "text-zinc-900"
              }`}
            >
              {product.name}
            </h1>
            {subtitle && subtitle !== fullDesc && (
              <p className={`text-sm mt-1.5 font-medium ${isPremium ? "text-zinc-300" : "text-zinc-700"}`}>
                {subtitle}
              </p>
            )}
          </div>

          {/* Price & MRP */}
          <div className="flex items-baseline gap-3">
            <span className={`text-2xl sm:text-3xl font-bold tracking-tight ${isPremium ? "text-amber-400" : "text-zinc-900"}`}>
              ₹{numericPrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-base sm:text-lg text-zinc-400 line-through">
                ₹{numericMrp.toFixed(2)}
              </span>
            )}
          </div>

          {/* Short Editorial Description */}
          {fullDesc && (
            <p className={`text-xs sm:text-sm leading-relaxed ${isPremium ? "text-zinc-300" : "text-zinc-600"}`}>
              {fullDesc}
            </p>
          )}

          {/* Variant Option Pill Selectors */}
          {product.hasVariants && Array.isArray(product.options) && product.options.length > 0 && (
            <div className="space-y-3 pt-1">
              {product.options.map((opt) => (
                <div key={opt.id || opt.name} className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 block">
                    Select {opt.name}
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {(opt.values || []).map((val) => {
                      const active = selectedOptions[opt.name] === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => onSelectOption(opt.name, val)}
                          className={`inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                            active
                              ? isPremium
                                ? "border-amber-400 bg-amber-400 text-zinc-950"
                                : "border-[#1e5f5a] bg-[#1e5f5a] text-white"
                              : isPremium
                                ? "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"
                                : "border-zinc-300 bg-white text-zinc-700 hover:border-[#1e5f5a]"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full border ${
                              active
                                ? isPremium
                                  ? "bg-zinc-950 border-zinc-950"
                                  : "bg-white border-white"
                                : "border-current opacity-60"
                            }`}
                          />
                          {val}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pill Quantity + Add To Cart Row */}
          {FEATURES.cart && (
            <div className="flex items-center gap-3 pt-2">
              <div
                className={`inline-flex items-center justify-between border rounded-full h-11 px-3 min-w-[104px] ${
                  isPremium ? "border-zinc-700 bg-zinc-950 text-white" : "border-zinc-300 bg-white text-zinc-900"
                }`}
              >
                <button
                  type="button"
                  onClick={onDecrementQty}
                  aria-label="Decrease quantity"
                  className="w-7 h-7 flex items-center justify-center text-base text-zinc-500 hover:text-current cursor-pointer select-none"
                >
                  −
                </button>
                <span className="text-sm font-semibold px-2">{quantity}</span>
                <button
                  type="button"
                  onClick={onIncrementQty}
                  aria-label="Increase quantity"
                  className="w-7 h-7 flex items-center justify-center text-base text-zinc-500 hover:text-current cursor-pointer select-none"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={onAddToCart}
                disabled={isOutOfStock}
                className={`flex-1 h-11 px-6 rounded-full text-xs sm:text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                  isPremium
                    ? "bg-amber-400 text-zinc-950 hover:bg-amber-500 shadow-[0_0_24px_rgba(251,191,36,0.2)]"
                    : "bg-[#1e5f5a] text-white hover:bg-[#164a46] shadow-sm"
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {isOutOfStock ? "Out of Stock" : "Add To Cart"}
              </button>
            </div>
          )}

          {/* External Marketplace Links */}
          {Array.isArray(product.links) && product.links.length > 0 && (
            <div className="pt-2 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 block">
                Available Online At
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.links.map((link) => (
                  <a
                    key={link.id || link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full transition-all ${
                      isPremium
                        ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                        : "bg-[#1e5f5a] text-white hover:bg-[#164a46]"
                    }`}
                  >
                    <span>Buy on {link.platformName || link.platform?.name || "Store"}</span>
                    <span>→</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
