"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/components/ui/ProductCard";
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

function ShopContent({ isPremium }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categoryParam = searchParams.get("category") || "all";
  const searchParam = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [dbCategories, setDbCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchStoreProducts(), fetchStoreCategories()])
      .then(([prodList, catList]) => {
        setProducts(prodList);
        setDbCategories(catList);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!categoryParam || categoryParam === "all") {
      setSelectedCategory("all");
      return;
    }
    const lower = categoryParam.toLowerCase();
    if (SLUG_TO_CATEGORY[lower]) {
      setSelectedCategory(SLUG_TO_CATEGORY[lower]);
    } else {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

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
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.push(qs ? `?${qs}` : "?", { scroll: false });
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
        const query = searchQuery.toLowerCase();
        const matchesName = (product.name || "").toLowerCase().includes(query);
        const matchesDesc = (product.desc || product.description || "").toLowerCase().includes(query);
        const matchesCat = (product.category || "").toLowerCase().includes(query);
        const matchesSku = (product.sku || "").toLowerCase().includes(query);
        return matchesName || matchesDesc || matchesCat || matchesSku;
      }

      return true;
    });
  }, [products, selectedCategory, searchQuery]);

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === "price-low") return Number(a.price) - Number(b.price);
      if (sortBy === "price-high") return Number(b.price) - Number(a.price);
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      const scoreA = a.tag === "Best Seller" || a.tag === "Premium" ? 2 : a.tag === "New" ? 1 : 0;
      const scoreB = b.tag === "Best Seller" || b.tag === "Premium" ? 2 : b.tag === "New" ? 1 : 0;
      return scoreB - scoreA;
    });
  }, [filteredProducts, sortBy]);

  return (
    <div
      className={`min-h-screen py-16 sm:py-24 transition-colors duration-500 relative ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b pb-6 mb-12 border-zinc-800/10 dark:border-zinc-800 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              {isPremium ? "Premium Collection" : "Explore Collections"}
            </h1>
            <p className="text-zinc-500 text-xs sm:text-sm mt-2">
              Showing {sortedProducts.length} of {products.length} botanical treatments
            </p>
          </div>

          <div className="relative w-full sm:w-64 md:w-80">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full border text-xs sm:text-sm px-4 py-2.5 rounded-xs outline-none transition-colors ${
                isPremium
                  ? "bg-zinc-900 border-zinc-800 text-white focus:border-amber-400"
                  : "bg-white border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
              }`}
            />
          </div>
        </div>

        {/* Filters and Sorting toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categoriesList.map((cat) => {
              const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xs border transition-all cursor-pointer ${
                    isSelected
                      ? isPremium
                        ? "bg-amber-400 border-amber-400 text-zinc-950"
                        : "bg-[#1e5f5a] border-[#1e5f5a] text-white"
                      : isPremium
                        ? "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-white"
                        : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400"
                  }`}
                >
                  {cat === "all" ? "All Products" : cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`border text-xs font-semibold px-3.5 py-2 rounded-xs outline-none cursor-pointer ${
                isPremium
                  ? "bg-zinc-900 border-zinc-800 text-white"
                  : "bg-white border-zinc-300 text-zinc-900"
              }`}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`aspect-square rounded-sm animate-pulse ${
                  isPremium ? "bg-zinc-900" : "bg-zinc-200/70"
                }`}
              />
            ))}
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center gap-3">
            <p className="text-lg font-medium">No matching treatments found</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
                router.push(isPremium ? "/premium/shop" : "/shop");
              }}
              className={`px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xs cursor-pointer ${
                isPremium ? "bg-amber-400 text-zinc-950" : "bg-zinc-900 text-white"
              }`}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} isPremium={isPremium} />
            ))}
          </div>
        )}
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
