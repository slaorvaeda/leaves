"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

function ShopContent({ isPremium }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const categoryParam = searchParams.get("category") || "all";
  const searchParam = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  // Sync state with URL search params
  useEffect(() => {
    if (categoryParam) {
      // Map URL categories to display category name
      if (categoryParam === "cleansers" || categoryParam === "toners" || categoryParam === "serums" || categoryParam === "moisturizers" || categoryParam === "sunscreen") {
        setSelectedCategory("Skin Care");
      } else if (categoryParam === "body-washes" || categoryParam === "lotions" || categoryParam === "scrubs" || categoryParam === "hand-foot") {
        setSelectedCategory("Body Care");
      } else if (categoryParam === "nail-care" || categoryParam === "manicure" || categoryParam === "pedicure" || categoryParam === "tools") {
        setSelectedCategory("Manicure & Pedicure");
      } else {
        setSelectedCategory("all");
      }
    }
  }, [categoryParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  // Handler for category filter change
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    
    // Update URL params
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      params.delete("category");
    } else {
      // Map display name back to URL param values
      if (cat === "Skin Care") params.set("category", "cleansers");
      else if (cat === "Body Care") params.set("category", "lotions");
      else if (cat === "Manicure & Pedicure") params.set("category", "nail-care");
    }
    router.push(`?${params.toString()}`, { scroll: false });
  };

  // Filter products
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Filter by layout constraints (if Premium route, show premium products + high-end products, or just all)
    // To make it fun, L'Or Celeste is Premium lineup, let's keep all items purchasable on both pages, but highlight differently!
    
    // 2. Category Filter
    if (selectedCategory !== "all" && product.category !== selectedCategory) {
      return false;
    }
    
    // 3. Search Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesDesc = product.desc.toLowerCase().includes(query);
      const matchesCat = product.category.toLowerCase().includes(query);
      return matchesName || matchesDesc || matchesCat;
    }

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") {
      return Number(a.price) - Number(b.price);
    }
    if (sortBy === "price-high") {
      return Number(b.price) - Number(a.price);
    }
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    // Default featured sort (premium / best seller products first)
    const scoreA = (a.tag === "Best Seller" || a.tag === "Premium") ? 2 : (a.tag === "New" ? 1 : 0);
    const scoreB = (b.tag === "Best Seller" || b.tag === "Premium") ? 2 : (b.tag === "New" ? 1 : 0);
    return scoreB - scoreA;
  });

  const categoriesList = ["all", "Skin Care", "Body Care", "Manicure & Pedicure"];

  return (
    <div className={`min-h-screen py-16 sm:py-24 transition-colors duration-500 relative ${
      isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
    }`}>
      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        
        {/* Page title and count */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b pb-6 mb-12 border-zinc-800/10 dark:border-zinc-800 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              {isPremium ? "Premium Collection" : "Explore Collections"}
            </h1>
            <p className="text-zinc-500 text-xs sm:text-sm mt-2">
              Showing {sortedProducts.length} of {PRODUCTS.length} botanical treatments
            </p>
          </div>

          {/* Search Box inside shop */}
          <div className="relative w-full sm:w-64 md:w-80">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                const params = new URLSearchParams(searchParams.toString());
                if (e.target.value) params.set("search", e.target.value);
                else params.delete("search");
                router.push(`?${params.toString()}`, { scroll: false });
              }}
              className={`w-full border text-xs px-4 py-3 pl-10 rounded-xs outline-none transition-colors ${
                isPremium 
                  ? "border-zinc-800 bg-[#09090b] text-white focus:border-amber-400/80" 
                  : "border-zinc-300 bg-white text-zinc-900 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/10"
              }`}
            />
            <svg
              className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Filter & Sorting Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          
          {/* Category buttons tab lineup */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 lg:pb-0 select-none">
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer flex-shrink-0 ${
                  selectedCategory === cat
                    ? isPremium
                      ? "bg-amber-400 border-amber-400 text-zinc-950 font-extrabold shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                      : "bg-orange-600 border-orange-600 text-white shadow-[0_4px_12px_rgba(234,88,12,0.15)]"
                    : isPremium
                      ? "bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300"
                      : "bg-white border-zinc-200 hover:bg-zinc-50 text-zinc-700"
                }`}
              >
                {cat === "all" ? "All Products" : cat}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-3 justify-end">
            <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Sort By</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`border text-xs px-4 py-2.5 rounded-xs outline-none font-bold uppercase tracking-wider cursor-pointer ${
                isPremium
                  ? "border-zinc-800 bg-zinc-900 text-white focus:border-amber-400/80"
                  : "border-zinc-300 bg-white text-zinc-700 focus:border-orange-500"
              }`}
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* Grid display */}
        {sortedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <span className="text-4xl text-zinc-400">🔍</span>
            <h3 className="text-lg font-medium mt-2">No products found</h3>
            <p className="text-zinc-500 text-sm max-w-sm">
              We couldn't find any products matching your selection. Try modifying your filter or query term.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
                const params = new URLSearchParams(searchParams.toString());
                params.delete("category");
                params.delete("search");
                router.push(`?${params.toString()}`, { scroll: false });
              }}
              className={`px-6 py-2.5 border text-xs font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer mt-2 ${
                isPremium
                  ? "bg-amber-400 border-amber-400 text-zinc-950 hover:bg-amber-500"
                  : "bg-orange-600 border-orange-600 text-white hover:bg-orange-700"
              }`}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {sortedProducts.map((product) => (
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

export default function ShopPage({ isPremium }) {
  return (
    <Suspense fallback={
      <div className={`min-h-screen flex items-center justify-center ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7]"
      }`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-zinc-400" />
      </div>
    }>
      <ShopContent isPremium={isPremium} />
    </Suspense>
  );
}
