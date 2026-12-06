"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import ShopProductCard from "@/components/shop/ShopProductCard";
import { fetchStoreProducts, fetchStoreCategories } from "@/utils/catalog";

const SLUG_TO_CATEGORY = {
  cleansers: "Skin Care",
  toners: "Skin Care",
  serums: "Skin Care",
  moisturizers: "Skin Care",
  sunscreen: "Skin Care",
  "body-washes": "Body Care",
  lotions: "Body Care",
  scrubs: "Body Care",
  "hand-foot": "Body Care",
  "nail-care": "Manicure & Pedicure",
  manicure: "Manicure & Pedicure",
  pedicure: "Manicure & Pedicure",
  tools: "Manicure & Pedicure",
  combos: "Manicure & Pedicure",
};

const PAGE_SIZE = 12;

function resolveCategoryParam(param) {
  if (!param || param === "all") return "all";
  const lower = param.toLowerCase();
  return SLUG_TO_CATEGORY[lower] || param;
}

function getPageNumbers(current, total) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [1];
  if (current > 3) pages.push("...");
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

function ShopContent({ isPremium }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categoryParam = searchParams.get("category") || "all";
  const searchParam = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [dbCategories, setDbCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [prevCategoryParam, setPrevCategoryParam] = useState(categoryParam);
  const [prevSearchParam, setPrevSearchParam] = useState(searchParam);

  const [selectedCategory, setSelectedCategory] = useState(() =>
    resolveCategoryParam(categoryParam)
  );
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  if (categoryParam !== prevCategoryParam) {
    setPrevCategoryParam(categoryParam);
    setSelectedCategory(resolveCategoryParam(categoryParam));
    setCurrentPage(1);
  }

  if (searchParam !== prevSearchParam) {
    setPrevSearchParam(searchParam);
    setSearchQuery(searchParam);
    setCurrentPage(1);
  }

  useEffect(() => {
    let active = true;
    Promise.all([fetchStoreProducts(), fetchStoreCategories()])
      .then(([prodList, catList]) => {
        if (!active) return;
        setProducts(prodList);
        setDbCategories(catList);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categoriesList = useMemo(() => {
    const set = new Set(["all", "Skin Care", "Body Care", "Manicure & Pedicure"]);
    dbCategories.forEach((c) => {
      if (c?.name?.trim()) set.add(c.name.trim());
    });
    products.forEach((p) => {
      if (p?.category?.trim()) set.add(p.category.trim());
    });
    return Array.from(set);
  }, [dbCategories, products]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.push(qs ? `?${qs}` : "?", { scroll: false });
  };

  const resetAll = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    setCurrentPage(1);
    router.push(isPremium ? "/premium/shop" : "/shop", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (
        selectedCategory !== "all" &&
        (product.category || "").toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = `${product.name || ""} ${product.desc || ""} ${product.category || ""} ${product.sku || ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [products, selectedCategory, searchQuery]);

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === "price-low") return Number(a.price) - Number(b.price);
      if (sortBy === "price-high") return Number(b.price) - Number(a.price);
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "newest") return Number(b.id) - Number(a.id);
      const scoreA = a.tag === "Best Seller" || a.tag === "Premium" ? 2 : a.tag === "New" ? 1 : 0;
      const scoreB = b.tag === "Best Seller" || b.tag === "Premium" ? 2 : b.tag === "New" ? 1 : 0;
      return scoreB - scoreA;
    });
  }, [filteredProducts, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = sortedProducts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const showingStart = sortedProducts.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const showingEnd = Math.min(safePage * PAGE_SIZE, sortedProducts.length);

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      {/* Top Centered Shop Banner */}
      <div
        className={`relative overflow-hidden py-12 sm:py-16 border-b text-center ${
          isPremium
            ? "bg-zinc-900/50 border-zinc-800"
            : "bg-[#1e5f5a]/[0.04] border-zinc-200/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {isPremium ? "Premium Shop" : "Shop"}
          </h1>
          <div className="mt-2.5 flex items-center justify-center gap-2 text-xs text-zinc-500">
            <Link
              href={isPremium ? "/premium" : "/"}
              className={`transition-colors ${
                isPremium ? "hover:text-amber-400" : "hover:text-[#1e5f5a]"
              }`}
            >
              Home
            </Link>
            <span>/</span>
            <span className={isPremium ? "text-amber-400 font-medium" : "text-zinc-800 font-medium"}>
              Shop
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area (Full Width Grid) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
        {/* Top Controls Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categoriesList.map((cat) => {
              const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer ${
                    isSelected
                      ? isPremium
                        ? "bg-amber-400 border-amber-400 text-zinc-950 font-semibold"
                        : "bg-[#1e5f5a] border-[#1e5f5a] text-white font-semibold"
                      : isPremium
                        ? "bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                        : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {cat === "all" ? "All Products" : cat}
                </button>
              );
            })}
          </div>

          {/* Count + Search + Sort */}
          <div className="flex flex-wrap items-center gap-3 lg:ml-auto">
            <span className={`text-xs ${isPremium ? "text-zinc-400" : "text-zinc-500"}`}>
              Showing {showingStart}–{showingEnd} of {sortedProducts.length} results
            </span>

            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className={`border text-xs px-3.5 py-2 pr-8 rounded-full outline-none transition-colors w-44 sm:w-52 ${
                  isPremium
                    ? "bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500 focus:border-amber-400"
                    : "bg-white border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-[#1e5f5a]"
                }`}
              />
              <svg
                className="w-3.5 h-3.5 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs ${isPremium ? "text-zinc-400" : "text-zinc-500"}`}>
                Sort by :
              </span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className={`border text-xs font-medium px-3.5 py-2 rounded-full outline-none cursor-pointer ${
                  isPremium
                    ? "bg-zinc-900 border-zinc-800 text-white"
                    : "bg-white border-zinc-200 text-zinc-800"
                }`}
              >
                <option value="featured">Default Sorting</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <div
                  className={`aspect-[4/4.2] rounded-xl animate-pulse ${
                    isPremium ? "bg-zinc-900" : "bg-zinc-200/70"
                  }`}
                />
                <div className={`h-4 w-2/3 rounded animate-pulse ${isPremium ? "bg-zinc-900" : "bg-zinc-200/70"}`} />
                <div className={`h-4 w-1/3 rounded animate-pulse ${isPremium ? "bg-zinc-900" : "bg-zinc-200/70"}`} />
              </div>
            ))}
          </div>
        ) : paginatedProducts.length === 0 ? (
          <div
            className={`py-20 px-6 text-center rounded-xl border flex flex-col items-center gap-3 ${
              isPremium ? "border-zinc-800 bg-zinc-900/30" : "border-zinc-200 bg-white/60"
            }`}
          >
            <p className="text-base font-semibold">No matching treatments found</p>
            <p className="text-xs text-zinc-500 max-w-sm">
              Try resetting the search or category selection to explore our full botanical range.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className={`mt-2 px-6 py-2.5 text-xs font-semibold rounded-full cursor-pointer ${
                isPremium ? "bg-amber-400 text-zinc-950" : "bg-[#1e5f5a] text-white"
              }`}
            >
              Reset
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
              <ShopProductCard key={product.id} product={product} isPremium={isPremium} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                isPremium ? "text-zinc-300 hover:bg-zinc-800" : "text-zinc-600 hover:bg-zinc-200/70"
              }`}
              aria-label="Previous page"
            >
              ‹
            </button>

            {getPageNumbers(safePage, totalPages).map((item, idx) =>
              item === "..." ? (
                <span key={`ellipsis-${idx}`} className="px-1.5 text-xs text-zinc-400">
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCurrentPage(item)}
                  className={`w-8 h-8 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    safePage === item
                      ? isPremium
                        ? "bg-amber-400 text-zinc-950"
                        : "bg-[#1e5f5a] text-white"
                      : isPremium
                        ? "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        : "text-zinc-700 hover:bg-zinc-200/70"
                  }`}
                >
                  {item}
                </button>
              )
            )}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                isPremium ? "text-zinc-300 hover:bg-zinc-800" : "text-zinc-600 hover:bg-zinc-200/70"
              }`}
              aria-label="Next page"
            >
              ›
            </button>
          </div>
        )}

        {/* Bottom 3-Column Feature Strip */}
        <div
          className={`mt-16 pt-10 border-t grid grid-cols-1 sm:grid-cols-3 gap-8 ${
            isPremium ? "border-zinc-800" : "border-zinc-200"
          }`}
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                isPremium ? "bg-amber-400/10 text-amber-400" : "bg-[#1e5f5a]/10 text-[#1e5f5a]"
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold">Free Shipping</h3>
              <p className="text-xs text-zinc-500 mt-0.5">Free shipping for order above ₹999</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                isPremium ? "bg-amber-400/10 text-amber-400" : "bg-[#1e5f5a]/10 text-[#1e5f5a]"
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold">Flexible Payment</h3>
              <p className="text-xs text-zinc-500 mt-0.5">Multiple secure payment options</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                isPremium ? "bg-amber-400/10 text-amber-400" : "bg-[#1e5f5a]/10 text-[#1e5f5a]"
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728M5.636 5.636a9 9 0 000 12.728M12 18h.01M8 12a4 4 0 118 0c0 1.657-1.343 3-3 3h-2" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold">24×7 Support</h3>
              <p className="text-xs text-zinc-500 mt-0.5">We support online all days.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage({ isPremium }) {
  return (
    <Suspense
      fallback={
        <div
          className={`min-h-screen flex items-center justify-center ${
            isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
          }`}
        >
          <div className="h-8 w-8 border-2 border-current border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ShopContent isPremium={isPremium} />
    </Suspense>
  );
}
