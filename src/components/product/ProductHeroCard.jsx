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
 * Decorative multi-thread botanical embroidery overlay for the hero details card.
 */
function PanelEmbroidery({ isPremium }) {
  const leafThread = isPremium ? "#fbbf24" : "#1e5f5a";
  const blossomThread = isPremium ? "#fde68a" : "#c26a2d";
  const goldThread = isPremium ? "#f59e0b" : "#b88a36";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden rounded-3xl ${
        isPremium ? "opacity-35" : "opacity-65"
      }`}
    >
      {/* Double Stitched Frame */}
      <div
        className={`absolute inset-2.5 rounded-[22px] border ${
          isPremium ? "border-amber-400/25" : "border-[#1e5f5a]/15"
        }`}
      />
      <div
        className={`absolute inset-3.5 rounded-[18px] border border-dashed ${
          isPremium ? "border-amber-300/30" : "border-[#c26a2d]/25"
        }`}
      />

      {/* Top-Left Corner Stitched Blossom & Sprig */}
      <svg viewBox="0 0 150 140" fill="none" className="absolute top-2.5 left-2.5 w-24 h-24 sm:w-28 sm:h-28">
        <path
          d="M16 112 C22 66, 52 34, 114 18"
          stroke={leafThread}
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M20 116 C28 72, 56 40, 116 24"
          stroke={goldThread}
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
        {/* Satin-stitched leaves */}
        <path
          d="M44 58 C30 46, 32 26, 48 24 C56 36, 54 48, 44 58 Z"
          fill={leafThread}
          fillOpacity="0.1"
          stroke={leafThread}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path d="M44 56 L46 28 M39 44 L45 40 M42 36 L47 33" stroke={leafThread} strokeOpacity="0.35" strokeWidth="0.9" strokeLinecap="round" />

        <path
          d="M72 34 C66 20, 78 8, 92 14 C92 26, 82 32, 72 34 Z"
          fill={leafThread}
          fillOpacity="0.1"
          stroke={leafThread}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path d="M74 32 L88 17" stroke={leafThread} strokeOpacity="0.35" strokeWidth="0.9" strokeLinecap="round" />

        {/* Lazy-daisy corner flower */}
        <g transform="translate(26 78)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 -4 C3 -13, -3 -13, 0 -4 Z"
              transform={`rotate(${deg})`}
              fill={blossomThread}
              fillOpacity="0.16"
              stroke={blossomThread}
              strokeOpacity="0.5"
              strokeWidth="1.1"
            />
          ))}
          <circle cx="0" cy="0" r="2.6" fill={goldThread} fillOpacity="0.7" />
        </g>

        {/* Cross-stitch & French knots */}
        <circle cx="104" cy="28" r="1.8" fill={blossomThread} fillOpacity="0.55" />
        <circle cx="58" cy="48" r="1.6" fill={goldThread} fillOpacity="0.6" />
        <path d="M108 12 L114 18 M114 12 L108 18" stroke={goldThread} strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
      </svg>

      {/* Bottom-Right Multi-Thread Botanical Bouquet */}
      <svg viewBox="0 0 300 260" fill="none" className="absolute -bottom-1 -right-1 w-56 h-48 sm:w-72 sm:h-60">
        {/* Main sweeping stems + running stitch thread */}
        <path
          d="M286 244 C224 214, 174 166, 114 58"
          stroke={leafThread}
          strokeOpacity="0.45"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M278 238 C218 208, 170 162, 118 66"
          stroke={goldThread}
          strokeOpacity="0.4"
          strokeWidth="1.1"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
        <path
          d="M210 194 C156 204, 102 190, 52 148"
          stroke={leafThread}
          strokeOpacity="0.4"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M240 218 C252 162, 248 112, 224 62"
          stroke={leafThread}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />

        {/* Satin-stitched veined leaves */}
        <g>
          <path
            d="M142 108 C114 96, 104 66, 124 52 C142 66, 150 90, 142 108 Z"
            fill={leafThread}
            fillOpacity="0.12"
            stroke={leafThread}
            strokeOpacity="0.48"
            strokeWidth="1.3"
          />
          <path
            d="M140 104 L125 58 M129 90 L134 82 M124 78 L131 71 M123 68 L128 63"
            stroke={leafThread}
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <path
            d="M174 146 C194 120, 224 114, 238 134 C222 152, 194 156, 174 146 Z"
            fill={leafThread}
            fillOpacity="0.12"
            stroke={leafThread}
            strokeOpacity="0.48"
            strokeWidth="1.3"
          />
          <path
            d="M178 144 L230 134 M194 139 L204 129 M208 136 L217 128"
            stroke={leafThread}
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <path
            d="M158 136 C128 134, 110 112, 120 92 C142 98, 156 116, 158 136 Z"
            fill={leafThread}
            fillOpacity="0.1"
            stroke={leafThread}
            strokeOpacity="0.42"
            strokeWidth="1.25"
          />
          <path d="M154 132 L125 97" stroke={leafThread} strokeOpacity="0.32" strokeWidth="1" strokeLinecap="round" />

          <path
            d="M214 194 C236 172, 264 174, 274 194 C254 210, 230 208, 214 194 Z"
            fill={leafThread}
            fillOpacity="0.12"
            stroke={leafThread}
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <path d="M218 193 L266 192" stroke={leafThread} strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />

          <path
            d="M134 192 C116 174, 118 150, 138 146 C148 160, 146 178, 134 192 Z"
            fill={leafThread}
            fillOpacity="0.1"
            stroke={leafThread}
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <path
            d="M90 172 C70 178, 52 166, 56 146 C72 146, 86 158, 90 172 Z"
            fill={leafThread}
            fillOpacity="0.1"
            stroke={leafThread}
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
        </g>

        {/* Hero 6-Petal Stitched Blossom with French-Knot Cluster */}
        <g transform="translate(196 176)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <path
                d="M0 -6 C8 -22, -8 -22, 0 -6 Z"
                fill={blossomThread}
                fillOpacity="0.16"
                stroke={blossomThread}
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <path d="M0 -9 L0 -16" stroke={blossomThread} strokeOpacity="0.45" strokeWidth="0.9" strokeLinecap="round" />
            </g>
          ))}
          <circle cx="0" cy="0" r="4.5" fill={goldThread} fillOpacity="0.35" stroke={goldThread} strokeOpacity="0.65" strokeWidth="1" />
          <circle cx="-2" cy="-1.5" r="1.3" fill={blossomThread} fillOpacity="0.7" />
          <circle cx="2" cy="-1" r="1.3" fill={blossomThread} fillOpacity="0.7" />
          <circle cx="0" cy="2" r="1.3" fill={blossomThread} fillOpacity="0.7" />
        </g>

        {/* Secondary Wildflower Blossom */}
        <g transform="translate(110 50)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 -4 C5 -15, -5 -15, 0 -4 Z"
              transform={`rotate(${deg})`}
              fill={blossomThread}
              fillOpacity="0.18"
              stroke={blossomThread}
              strokeOpacity="0.55"
              strokeWidth="1.1"
            />
          ))}
          <circle cx="0" cy="0" r="2.8" fill={goldThread} fillOpacity="0.75" />
        </g>

        {/* Third Delicate Bud Blossom */}
        <g transform="translate(226 62)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 -3 C4 -12, -4 -12, 0 -3 Z"
              transform={`rotate(${deg})`}
              fill={goldThread}
              fillOpacity="0.16"
              stroke={goldThread}
              strokeOpacity="0.5"
              strokeWidth="1"
            />
          ))}
          <circle cx="0" cy="0" r="2.2" fill={blossomThread} fillOpacity="0.7" />
        </g>

        {/* Scattered French-Knot Berries & Seed Stitches */}
        <circle cx="88" cy="112" r="2.2" fill={blossomThread} fillOpacity="0.55" />
        <circle cx="78" cy="122" r="1.8" fill={goldThread} fillOpacity="0.6" />
        <circle cx="242" cy="108" r="2.2" fill={blossomThread} fillOpacity="0.55" />
        <circle cx="250" cy="118" r="1.7" fill={goldThread} fillOpacity="0.6" />
        <circle cx="164" cy="224" r="2.2" fill={blossomThread} fillOpacity="0.5" />
        <circle cx="176" cy="228" r="1.6" fill={leafThread} fillOpacity="0.5" />
        <path d="M96 196 L102 202 M102 196 L96 202" stroke={goldThread} strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
        <path d="M258 148 L264 154 M264 148 L258 154" stroke={blossomThread} strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Elevated split hero card featuring product gallery with floating vertical thumbnails
 * on the left and pricing, variant pills, and purchase controls on the right.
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
  const subtitle = getConciseSubtitle(product);
  const fullDesc = (product?.desc || product?.description || "").trim();

  return (
    <section
      className={`w-full rounded-3xl overflow-hidden border transition-colors duration-500 ${
        isPremium
          ? "bg-zinc-900/80 border-zinc-800 shadow-2xl"
          : " border-0"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-16 items-stretch md:gap-4">
        {/* Left: Product Image Stage with Floating Vertical Thumbnails */}
        <div
          className={`lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] shadow-[0_18px_50px_-24px_rgba(24,24,27,0.16)] lg:min-h-[520px] flex items-center justify-center p-6 sm:p-10 rounded-3xl ${
            isPremium ? "bg-zinc-950/70" : "bg-[#ffffff]"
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
              className="object-contain bg-white"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Right: Editorial Details & Purchase Panel */}
        <div className="lg:col-span-10 relative overflow-hidden p-6 sm:p-10 lg:p-12 bg-black/10 rounded-3xl">
          <PanelEmbroidery isPremium={isPremium} />

          <div className="relative z-10 flex flex-col gap-5">
          {/* Category Eyebrow, Marks & Stock */}
          <div className="flex flex-wrap items-center gap-2">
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
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full shadow-xs transition-all ${
                      isPremium
                        ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                        : "bg-zinc-900 text-white hover:bg-orange-600"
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
      </div>
    </section>
  );
}
