"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchProductDetails, fetchStoreProducts } from "@/utils/catalog";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { FEATURES } from "@/config/features";
import ProductCard from "@/components/ui/ProductCard";
import { ProductDetailSkeleton } from "@/components/ui/Skeletons";

export default function ProductDetail({ productId, isPremium }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedOptions, setSelectedOptions] = useState({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchProductDetails(productId), fetchStoreProducts()])
      .then(([prod, all]) => {
        if (!active) return;
        setProduct(prod);
        if (prod) {
          setSelectedImage(prod.image || prod.imageUrl || "/prod_ceramide.png");
          if (Array.isArray(prod.options) && prod.options.length > 0) {
            const initial = {};
            prod.options.forEach((opt) => {
              if (Array.isArray(opt.values) && opt.values.length > 0) {
                initial[opt.name] = opt.values[0];
              }
            });
            setSelectedOptions(initial);
          }
          const related = all
            .filter((p) => p.category === prod.category && String(p.id) !== String(prod.id))
            .slice(0, 4);
          setRelatedProducts(related);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productId]);

  const matchedVariant = useMemo(() => {
    if (!product || !product.hasVariants || !Array.isArray(product.variants)) return null;
    return product.variants.find((variant) =>
      Object.keys(selectedOptions).every(
        (key) => variant.combination && variant.combination[key] === selectedOptions[key]
      )
    );
  }, [product, selectedOptions]);

  const displayImage = matchedVariant?.imageUrl || selectedImage || product?.image || "/prod_ceramide.png";
  const displayPrice = matchedVariant ? Number(matchedVariant.price).toFixed(2) : product?.price;
  const availableStock = matchedVariant ? Number(matchedVariant.stock ?? 0) : Number(product?.stock ?? 99);
  const isOutOfStock = availableStock <= 0;

  if (loading) {
    return <ProductDetailSkeleton isPremium={isPremium} />;
  }

  if (!product) {
    return (
      <div
        className={`min-h-[60vh] flex flex-col items-center justify-center gap-4 ${
          isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
        }`}
      >
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <p className="text-zinc-500">The product you are looking for does not exist or has been removed.</p>
        <Link
          href={isPremium ? "/premium" : "/"}
          className={`px-6 py-2.5 border text-xs font-bold uppercase tracking-wider rounded-xs transition-all ${
            isPremium
              ? "bg-amber-400 border-amber-400 text-zinc-950 hover:bg-amber-500"
              : "bg-zinc-900 border-zinc-900 text-white hover:bg-zinc-800"
          }`}
        >
          Return Home
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const allImages = product.allImages?.length ? product.allImages : [displayImage];
  const incrementQty = () => setQuantity((q) => (q < availableStock ? q + 1 : q));
  const decrementQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    const itemToAdd = matchedVariant
      ? {
          ...product,
          name: `${product.name} (${matchedVariant.title || Object.values(selectedOptions).join(" / ")})`,
          price: displayPrice,
          image: displayImage,
        }
      : product;
    addToCart(itemToAdd, quantity, matchedVariant?.id || null);
  };

  return (
    <div
      className={`min-h-screen py-2 sm:py-2 transition-colors duration-500 relative ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        <div className="flex items-center gap-2 text-[10px] sm:text-xs tracking-wider uppercase text-zinc-500 mb-8 sm:mb-12 select-none">
          <Link href={isPremium ? "/premium" : "/"} className="hover:text-zinc-400">
            Home
          </Link>
          <span>/</span>
          <Link href={`${isPremium ? "/premium" : ""}/shop?category=${encodeURIComponent(product.category)}`} className="text-zinc-400 hover:underline">
            {product.category}
          </Link>
          <span>/</span>
          <span className={isPremium ? "text-amber-400" : "text-zinc-900"}>{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Gallery Thumbnails (Left) + Main Image Box */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 items-start">
            {allImages.length > 1 && (
              <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-x-visible sm:overflow-y-auto scrollbar-none w-full sm:w-16 md:w-20 sm:max-h-[520px] flex-shrink-0 pb-1 sm:pb-0">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xs overflow-hidden border transition-all cursor-pointer ${
                      displayImage === img
                        ? isPremium
                          ? "border-amber-400 ring-1 ring-amber-400"
                          : "border-[#1e5f5a] ring-1 ring-[#1e5f5a]"
                        : isPremium
                          ? "border-zinc-800 bg-zinc-900"
                          : "border-zinc-200 bg-[#f4f4f4]"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-contain p-1.5" sizes="80px" />
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex-1 w-full aspect-square flex items-center justify-center">
              <div
                className={`w-full h-full rounded-sm overflow-hidden flex items-center justify-center transition-colors duration-500 ${
                  isPremium ? "bg-zinc-900/60 border border-zinc-800" : "bg-[#f4f4f4]"
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={displayImage}
                    alt={product.name}
                    fill
                    className="object-contain"
                    priority
                    sizes="600px"
                  />
                </div>
              </div>

              {FEATURES.wishlist && (
              <button
                onClick={() => toggleWishlist(product)}
                className={`absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md active:scale-90 border backdrop-blur-xs cursor-pointer ${
                  isPremium
                    ? "bg-zinc-900/80 hover:bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-amber-400"
                    : "bg-white/80 hover:bg-white border-zinc-200 text-zinc-500 hover:text-red-500"
                }`}
                aria-label="Add to Wishlist"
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
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6 lg:gap-8">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-xs border ${
                    isPremium
                      ? "bg-amber-400/10 text-amber-400 border-amber-400/20"
                      : "bg-zinc-100 text-zinc-800 border-zinc-200"
                  }`}
                >
                  {product.category}
                </span>
                {product.tag && (
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest">{product.tag}</span>
                )}
                {Array.isArray(product.marks) &&
                  product.marks.map((mark) => (
                    <span
                      key={mark.id}
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs border"
                      style={{
                        backgroundColor: `${mark.color}15`,
                        borderColor: `${mark.color}40`,
                        color: mark.color,
                      }}
                    >
                      {mark.name}
                    </span>
                  ))}
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mt-2">
                {product.name}
              </h1>
            </div>

            <div className="flex items-center gap-2 select-none border-b pb-6 border-dashed border-zinc-800/10 dark:border-zinc-800">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 fill-current ${
                      i < Math.floor(product.rating || 4.8)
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
              <span className={`text-sm font-semibold ${isPremium ? "text-zinc-200" : "text-zinc-800"}`}>
                {product.rating || 4.8}
              </span>
              <span className="text-xs text-zinc-400">({product.reviews || "120"} customer reviews)</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-light tracking-tight">₹{displayPrice}</span>
              {product.mrp && Number(product.mrp) > Number(displayPrice) && (
                <span className="text-base text-zinc-400 line-through">₹{Number(product.mrp).toFixed(2)}</span>
              )}
              <span className={`text-xs font-semibold ml-auto ${isOutOfStock ? "text-red-500" : "text-teal-600"}`}>
                {isOutOfStock ? "Out of Stock" : `${availableStock} in stock`}
              </span>
            </div>

            <p className={`text-sm leading-relaxed font-light ${isPremium ? "text-zinc-300" : "text-zinc-600"}`}>
              {product.desc || product.description}
            </p>

            {/* Variant / Option Selectors */}
            {product.hasVariants && Array.isArray(product.options) && product.options.length > 0 && (
              <div className="space-y-4">
                {product.options.map((opt) => (
                  <div key={opt.id || opt.name} className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
                      {opt.name}: <span className={isPremium ? "text-amber-400" : "text-zinc-900"}>{selectedOptions[opt.name]}</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(opt.values || []).map((val) => {
                        const active = selectedOptions[opt.name] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setSelectedOptions((prev) => ({ ...prev, [opt.name]: val }))}
                            className={`px-3.5 py-2 text-xs font-semibold rounded-xs border transition-all cursor-pointer ${
                              active
                                ? isPremium
                                  ? "border-amber-400 bg-amber-400/15 text-amber-400"
                                  : "border-[#1e5f5a] bg-[#1e5f5a] text-white"
                                : isPremium
                                  ? "border-zinc-800 bg-zinc-900 text-zinc-300"
                                  : "border-zinc-300 bg-white text-zinc-700"
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity & Add to Cart */}
            {FEATURES.cart && (
            <div className="flex flex-col sm:flex-row gap-4 items-stretch mt-2 border-t border-b py-6 border-zinc-800/10 dark:border-zinc-800">
              <div
                className={`flex items-center justify-between border w-full sm:w-32 px-3 py-3 rounded-xs ${
                  isPremium ? "border-zinc-800 bg-[#09090b]" : "border-zinc-300 bg-white"
                }`}
              >
                <button
                  onClick={decrementQty}
                  className="text-lg px-2 text-zinc-400 hover:text-zinc-200 cursor-pointer select-none"
                >
                  −
                </button>
                <span className="text-sm font-bold">{quantity}</span>
                <button
                  onClick={incrementQty}
                  className="text-lg px-2 text-zinc-400 hover:text-zinc-200 cursor-pointer select-none"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-grow py-3 px-8 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-xs active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-center ${
                  isPremium
                    ? "bg-amber-400 text-zinc-950 hover:bg-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.2)] cursor-pointer"
                    : "bg-zinc-900 text-white hover:bg-zinc-800 cursor-pointer"
                }`}
              >
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
            )}

            {/* External Marketplace Links from CPanel */}
            {Array.isArray(product.links) && product.links.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Also Available On
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.links.map((link) => (
                    <a
                      key={link.id || link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 text-xs font-semibold border rounded-xs transition-colors ${
                        isPremium
                          ? "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-amber-400"
                          : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900"
                      }`}
                    >
                      Buy on {link.platformName || link.platform?.name || "Store"} →
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Tabbed Info Details */}
            <div className="mt-2">
              <div className="flex border-b border-zinc-800/10 dark:border-zinc-800 gap-6 text-sm">
                <button
                  onClick={() => setActiveTab("description")}
                  className={`pb-3 font-semibold transition-all relative cursor-pointer ${
                    activeTab === "description"
                      ? isPremium
                        ? "text-amber-400"
                        : "text-zinc-900 border-b-2 border-zinc-900"
                      : "text-zinc-500 hover:text-zinc-400"
                  }`}
                >
                  Description
                  {activeTab === "description" && isPremium && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("usage")}
                  className={`pb-3 font-semibold transition-all relative cursor-pointer ${
                    activeTab === "usage"
                      ? isPremium
                        ? "text-amber-400"
                        : "text-zinc-900 border-b-2 border-zinc-900"
                      : "text-zinc-500 hover:text-zinc-400"
                  }`}
                >
                  Details & Use
                  {activeTab === "usage" && isPremium && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                  )}
                </button>
              </div>

              <div className="py-6 text-xs sm:text-sm leading-relaxed text-zinc-500 font-light space-y-3">
                {activeTab === "description" ? (
                  <p>{product.details || product.desc || product.description}</p>
                ) : (
                  <>
                    {product.directions && (
                      <div>
                        <strong className={isPremium ? "text-zinc-200" : "text-zinc-800"}>Directions: </strong>
                        <span>{product.directions}</span>
                      </div>
                    )}
                    {product.ingredients && (
                      <div>
                        <strong className={isPremium ? "text-zinc-200" : "text-zinc-800"}>Ingredients: </strong>
                        <span>{product.ingredients}</span>
                      </div>
                    )}
                    {!product.directions && !product.ingredients && (
                      <ul className="list-disc pl-5 flex flex-col gap-2">
                        <li>100% skin safe formulas and premium natural extracts.</li>
                        <li>Sustainably sourced ingredients from certified organic labs.</li>
                        <li>Directions: Apply small quantity onto cleansed area morning and night. Massage gently in upward sweeps.</li>
                      </ul>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-24 sm:mt-32 border-t pt-16 border-zinc-800/10 dark:border-zinc-800">
            <h2 className="text-2xl font-semibold tracking-tight mb-12">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} isPremium={isPremium} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
