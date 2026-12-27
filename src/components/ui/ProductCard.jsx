"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { FEATURES } from "@/config/features";
import { buildProductEnquiryUrl } from "@/utils/enquiry";

function getPlatformMeta(link) {
  const label = (link?.platformName || link?.platform?.name || "").trim();
  const haystack = `${label} ${link?.url || ""}`.toLowerCase();

  if (haystack.includes("amazon")) {
    return { key: "amazon", label: label || "Amazon" };
  }
  if (haystack.includes("flipkart")) {
    return { key: "flipkart", label: label || "Flipkart" };
  }
  if (haystack.includes("nykaa")) {
    return { key: "nykaa", label: label || "Nykaa" };
  }
  if (haystack.includes("blinkit")) {
    return { key: "blinkit", label: label || "Blinkit" };
  }
  return { key: "store", label: label || "Store" };
}

function PlatformIcon({ platformKey }) {
  if (platformKey === "amazon") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
        <path
          d="M14.7 13.8c-.4.4-1 .6-1.7.6-.8 0-1.4-.4-1.4-1.1 0-.9.8-1.3 2.2-1.4h.9v1.9zm1.7-3c0-1.6-1-2.6-2.9-2.6-1.3 0-2.5.4-3.2 1.1l.9 1.2c.5-.5 1.3-.8 2-.8.9 0 1.4.4 1.4 1.2v.4h-1.2c-2.2 0-3.6.9-3.6 2.6 0 1.5 1.1 2.4 2.6 2.4 1 0 1.8-.4 2.4-1.1l.3.9h1.5c-.1-.5-.2-1.1-.2-1.8v-3.5z"
          fill="currentColor"
        />
        <path
          d="M5.2 17.5c2.2 1.5 4.8 2.2 7.5 2.2 2.4 0 4.8-.6 6.8-1.8.3-.2.1-.6-.3-.5-2.1.8-4.3 1.2-6.6 1.2-2.5 0-5-.6-7.2-1.6-.3-.2-.5.3-.2.5z"
          fill="#FF9900"
        />
        <path
          d="M18.9 16.5c.4-.3 1.4-.4 1.8 0 .3.3.1 1.3-.2 1.8-.2.3-.5.2-.4-.1.2-.5.4-1.2.2-1.4-.2-.2-.9-.1-1.3 0-.3.1-.4-.1-.1-.3z"
          fill="#FF9900"
        />
      </svg>
    );
  }

  if (platformKey === "flipkart") {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="4" y="6" width="16" height="14" rx="3" fill="#2874F0" />
        <path d="M9 6V5a3 3 0 016 0v1" fill="none" stroke="#2874F0" strokeWidth="1.8" />
        <path
          d="M13.8 10.2h-1.4c-.4 0-.6.2-.6.6v1.1h1.9l-.2 1.6h-1.7v4.1h-1.7v-4.1H9v-1.6h1.1v-1.2c0-1.3.8-2.1 2.2-2.1h1.5v1.6z"
          fill="#FFE500"
        />
      </svg>
    );
  }

  if (platformKey === "nykaa") {
    return (
      <span className="text-xs font-extrabold leading-none text-[#FC2779]">
        N
      </span>
    );
  }

  if (platformKey === "blinkit") {
    return (
      <span className="text-xs font-extrabold leading-none text-zinc-900 bg-[#F8CB46] w-full h-full flex items-center justify-center rounded-full">
        b
      </span>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

export default function ProductCard({ product, isPremium }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  const isWishlisted = isInWishlist(product.id);

  const productLink = isPremium ? `/premium/product/${product.id}` : `/product/${product.id}`;
  const secondaryImage = Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : null;
  const isOutOfStock = product.stock !== undefined && Number(product.stock) <= 0;
  const marketplaceLinks = Array.isArray(product.links)
    ? product.links.filter((l) => l && l.url)
    : [];

  const textTitleColor = isPremium
    ? "text-zinc-100 group-hover/card:text-amber-400"
    : "text-zinc-900 group-hover/card:text-teal-700";

  const textDescColor = isPremium ? "text-zinc-400" : "text-zinc-500";
  const starsColor = isPremium ? "text-amber-400" : "text-zinc-900";
  const starsBgColor = isPremium ? "text-zinc-700" : "text-zinc-200";

  return (
    <div className="h-full flex flex-col gap-2.5 group/card border border-[#e6e6e6] rounded-2xl p-2 bg-[#f4f4f4]">
      <div className="relative w-full aspect-square overflow-hidden flex items-center justify-center shrink-0">
        <Link
          href={productLink}
          className={`absolute inset-0 z-0 flex items-center justify-center transition-colors duration-500 p-4 ${isPremium ? "bg-zinc-900/60 border border-zinc-800" : "bg-[#ffffff]"
            }`}
        >
          <div className="relative w-full h-full">
            <Image
              src={product.image || product.imageUrl || "/prod_ceramide.png"}
              alt={product.name}
              fill
              className={`object-contain transition-opacity duration-300 ${secondaryImage ? "group-hover/card:opacity-0" : ""}`}
              sizes="300px"
            />
            {secondaryImage && (
              <Image
                src={secondaryImage}
                alt={`${product.name} preview`}
                fill
                className="object-contain opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"
                sizes="300px"
              />
            )}
          </div>
        </Link>

        {/* Tag / Mark Badges */}
        {Array.isArray(product.marks) && product.marks.length > 0 ? (
          <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1">
            {product.marks.slice(0, 2).map((mark) => (
              <span
                key={mark.id}
                className="text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-xs select-none border"
                style={{
                  backgroundColor: `${mark.color}20`,
                  borderColor: `${mark.color}50`,
                  color: mark.color,
                }}
              >
                {mark.name}
              </span>
            ))}
          </div>
        ) : product.tag === "New" ? (
          <span
            className={`absolute top-4 left-4 z-10 text-[9px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-xs select-none border transition-colors ${isPremium
                ? "bg-zinc-900 text-amber-400 border-amber-400/20"
                : "bg-white text-zinc-800 border-zinc-200"
              }`}
          >
            New
          </span>
        ) : null}

        {/* Wishlist Heart Button */}
        {FEATURES.wishlist && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md active:scale-90 border backdrop-blur-xs cursor-pointer ${isPremium
              ? "bg-zinc-900/80 hover:bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-amber-400"
              : "bg-white/80 hover:bg-white border-zinc-200 text-zinc-500 hover:text-red-500"
            }`}
          aria-label="Add to Wishlist"
        >
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${isWishlisted
                ? isPremium
                  ? "fill-current text-amber-400 scale-110"
                  : "fill-current text-red-500 scale-110"
                : "fill-none"
              }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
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

      {/* Product Details Section */}
      <div className="flex-1 flex flex-col gap-1 px-0.5">
        <Link href={productLink}>
          <h3 className={`font-semibold text-base sm:text-lg tracking-tight leading-snug line-clamp-1 transition-colors duration-300 ${textTitleColor}`}>
            {product.name}
          </h3>
        </Link>

        <p className={`text-xs sm:text-sm font-light leading-snug line-clamp-2 min-h-[38px] ${textDescColor}`}>
          {product.desc || product.description}
        </p>

        {/* Star Rating + Marketplace Links Row */}
        <div className="flex items-center gap-1.5 mt-auto pt-1 select-none">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3.5 h-3.5 fill-current ${i < Math.floor(product.rating || 4.8) ? starsColor : starsBgColor
                  }`}
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className={`text-xs font-semibold ${isPremium ? "text-zinc-300" : "text-zinc-700"}`}>
            {product.rating || 4.8}
          </span>

          <div className="ml-auto flex items-center gap-1.5">
            {marketplaceLinks.map((link) => {
              const meta = getPlatformMeta(link);
              return (
                <a
                  key={link.id || link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  title={`Buy on ${meta.label}`}
                  aria-label={`Buy ${product.name} on ${meta.label}`}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-2xs ${
                    isPremium
                      ? "bg-zinc-900 border-zinc-700 text-zinc-100 hover:border-amber-400"
                      : "bg-white border-zinc-200 text-zinc-900 hover:border-zinc-400"
                  }`}
                >
                  <PlatformIcon platformKey={meta.key} />
                </a>
              );
            })}

            <a
              href={buildProductEnquiryUrl(product, isPremium)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Enquire on WhatsApp"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              className={`h-9 px-3 rounded-full text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-all hover:scale-105 active:scale-95 shadow-2xs ${
                isPremium
                  ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                  : "bg-zinc-900 text-white hover:bg-orange-600"
              }`}
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.82.49 3.59 1.42 5.14L2 22l5-1.31A9.97 9.97 0 0012.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.79 14.12c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.25-4.79-4.18-4.93-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.32-.3.5-.14.17-.3.38-.43.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z" />
              </svg>
              <span>Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Quick Add Action Button */}
      {FEATURES.cart && (
      <button
        onClick={() => !isOutOfStock && addToCart(product, 1)}
        disabled={isOutOfStock}
        className={`w-full py-2.5 mt-1 border text-xs font-bold uppercase tracking-wider text-center transition-all duration-300 rounded-xs active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${isPremium
            ? "bg-zinc-900 hover:bg-amber-400 text-zinc-100 hover:text-zinc-950 border-zinc-800 hover:border-amber-400 cursor-pointer"
            : "bg-white hover:bg-zinc-50 border-zinc-900 text-zinc-900 cursor-pointer"
          }`}
      >
        {isOutOfStock ? "Out of Stock" : `Quick Add | ₹${product.price}`}
      </button>
      )}
    </div>
  );
}
