"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartWishlist } from "@/context/CartWishlistContext";

export default function ProductCard({ product, isPremium }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  
  const isWishlisted = isInWishlist(product.id);
  const productLink = isPremium ? `/premium/product/${product.id}` : `/product/${product.id}`;

  // Determine color variables based on Premium mode
  const textTitleColor = isPremium 
    ? "text-zinc-100 group-hover/card:text-amber-400" 
    : "text-zinc-900 group-hover/card:text-orange-600";
  const textDescColor = isPremium ? "text-zinc-400" : "text-zinc-500";
  const starsColor = isPremium ? "text-amber-400" : "text-zinc-900";
  const starsBgColor = isPremium ? "text-zinc-700" : "text-zinc-200";

  return (
    <div className={`flex flex-col gap-4 group/card transition-colors duration-500 w-full ${
      isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
    }`}>
      {/* Image Container & Wishlist controls */}
      <div className="relative w-full aspect-square overflow-hidden flex items-center justify-center">
        
        {/* Link wrapping image container for click details */}
        <Link 
          href={productLink}
          className={`absolute inset-0 z-0 flex items-center justify-center p-8 transition-colors duration-500 ${
            isPremium ? "bg-zinc-900/60 border border-zinc-800" : "bg-[#f4f4f4]"
          }`}
        >
          {/* Product centered image */}
          <div className="relative w-[100%] h-[100%] transition-transform duration-500 group-hover/card:scale-165 scale-150">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain"
              sizes="300px"
            />
          </div>
        </Link>

        {/* "New" Badge in top left corner */}
        {product.tag === "New" && (
          <span className={`absolute top-4 left-4 z-10 text-[9px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-xs select-none border transition-colors ${
            isPremium 
              ? "bg-zinc-900 text-amber-400 border-amber-400/20" 
              : "bg-white text-zinc-800 border-zinc-200"
          }`}>
            New
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md active:scale-90 border backdrop-blur-xs cursor-pointer ${
            isPremium
              ? "bg-zinc-900/80 hover:bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-amber-400"
              : "bg-white/80 hover:bg-white border-zinc-200 text-zinc-500 hover:text-red-500"
          }`}
          aria-label="Add to Wishlist"
        >
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${
              isWishlisted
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

      </div>

      {/* Product Details Section */}
      <div className="flex flex-col gap-1.5 px-0.5">
        <Link href={productLink}>
          <h3 className={`font-semibold text-lg tracking-tight leading-snug transition-colors duration-300 ${textTitleColor}`}>
            {product.name}
          </h3>
        </Link>
        
        <p className={`text-xs sm:text-sm font-light leading-relaxed min-h-[40px] ${textDescColor}`}>
          {product.desc}
        </p>

        {/* Star Rating Layout */}
        <div className="flex items-center gap-1.5 mt-1 select-none">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3.5 h-3.5 fill-current ${
                  i < Math.floor(product.rating) ? starsColor : starsBgColor
                }`}
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className={`text-xs font-semibold ${isPremium ? "text-zinc-300" : "text-zinc-700"}`}>
            {product.rating}
          </span>
          <span className="text-xs text-zinc-400">
            ({product.reviews} Reviews)
          </span>
        </div>
      </div>

      {/* Quick Add Action Button */}
      <button 
        onClick={() => addToCart(product, 1)}
        className={`w-full py-3 mt-2 border text-xs font-bold uppercase tracking-wider text-center transition-all duration-300 rounded-xs active:scale-[0.98] cursor-pointer ${
          isPremium
            ? "bg-zinc-900 hover:bg-amber-400 text-zinc-100 hover:text-zinc-950 border-zinc-800 hover:border-amber-400"
            : "bg-white hover:bg-zinc-50 border-zinc-900 text-zinc-900"
        }`}
      >
        Quick Add | {product.price}
      </button>
    </div>
  );
}
