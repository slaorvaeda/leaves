"use client";

import Link from "next/link";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { useLayout } from "@/context/LayoutContext";
import ProductCard from "@/components/ui/ProductCard";
import { FEATURES } from "@/config/features";
import FeatureDisabled from "@/components/ui/FeatureDisabled";

export default function WishlistPage() {
  const { wishlist } = useCartWishlist();
  const { isPremium } = useLayout();

  if (!FEATURES.wishlist) {
    return (
      <FeatureDisabled
        title="Wishlist Coming Soon"
        description="Saving items to a wishlist is temporarily disabled while we prepare our storefront."
        isPremium={isPremium}
      />
    );
  }

  return (
    <div className={`min-h-screen py-16 sm:py-24 transition-colors duration-500 relative ${
      isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
    }`}>
      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-12">
          {isPremium ? "Premium Saved Items" : "Saved Treatment Items"}
        </h1>

        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-6 py-20">
            <span className="text-5xl">🤍</span>
            <div className="text-center flex flex-col gap-1">
              <h2 className="text-xl font-medium">Your wishlist is empty</h2>
              <p className="text-zinc-500 text-sm">Tap the heart on products you love to save them here.</p>
            </div>
            <Link
              href={isPremium ? "/premium" : "/"}
              className={`px-8 py-3 mt-4 border text-xs font-bold uppercase tracking-wider rounded-xs transition-all ${
                isPremium
                  ? "bg-amber-400 border-amber-400 text-zinc-950 hover:bg-amber-500"
                  : "bg-zinc-900 border-zinc-900 text-white hover:bg-zinc-800"
              }`}
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {wishlist.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                isPremium={isPremium} 
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
