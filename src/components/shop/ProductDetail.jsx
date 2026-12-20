"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { fetchProductDetails, fetchStoreProducts } from "@/utils/catalog";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { ProductDetailSkeleton } from "@/components/ui/Skeletons";
import ProductBreadcrumb from "@/components/product/ProductBreadcrumb";
import ProductHeroCard from "@/components/product/ProductHeroCard";
import ProductSpotlightTabs from "@/components/product/ProductSpotlightTabs";
import RelatedProductsSection from "@/components/product/RelatedProductsSection";

function pickRelatedProducts(all, currentProd, count = 3) {
  if (!Array.isArray(all) || !currentProd) return [];
  const sameCategory = all.filter(
    (p) => p.category === currentProd.category && String(p.id) !== String(currentProd.id)
  );
  if (sameCategory.length >= count) {
    return sameCategory.slice(0, count);
  }
  const seen = new Set([String(currentProd.id), ...sameCategory.map((p) => String(p.id))]);
  const extras = all.filter((p) => !seen.has(String(p.id)));
  return [...sameCategory, ...extras].slice(0, count);
}

export default function ProductDetail({ productId, isPremium = false }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("about");
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedOptions, setSelectedOptions] = useState({});

  const [prevProductId, setPrevProductId] = useState(productId);

  if (productId !== prevProductId) {
    setPrevProductId(productId);
    setLoading(true);
    setQuantity(1);
    setActiveTab("about");
  }

  useEffect(() => {
    let active = true;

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
          } else {
            setSelectedOptions({});
          }
          setRelatedProducts(pickRelatedProducts(all, prod, 3));
        } else {
          setRelatedProducts([]);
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

  const displayImage =
    matchedVariant?.imageUrl || selectedImage || product?.image || "/prod_ceramide.png";
  const displayPrice = matchedVariant
    ? Number(matchedVariant.price).toFixed(2)
    : product?.price;
  const availableStock = matchedVariant
    ? Number(matchedVariant.stock ?? 0)
    : Number(product?.stock ?? 99);
  const isOutOfStock = availableStock <= 0;

  if (loading) {
    return <ProductDetailSkeleton isPremium={isPremium} />;
  }

  if (!product) {
    return (
      <div
        className={`min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 ${
          isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
        }`}
      >
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <p className="text-zinc-500 text-center max-w-md">
          The product you are looking for does not exist or has been removed.
        </p>
        <Link
          href={isPremium ? "/premium" : "/"}
          className={`px-7 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
            isPremium
              ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
              : "bg-[#1e5f5a] text-white hover:bg-[#164a46]"
          }`}
        >
          Return Home
        </Link>
      </div>
    );
  }

  const allImages = product.allImages?.length ? product.allImages : [displayImage];

  const handleSelectOption = (name, value) => {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }));
  };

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
      className={`min-h-screen py-6 sm:py-10 transition-colors duration-500 relative ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-14">
        <ProductBreadcrumb
          category={product.category}
          productName={product.name}
          isPremium={isPremium}
        />

        <ProductHeroCard
          product={product}
          allImages={allImages}
          displayImage={displayImage}
          onSelectImage={setSelectedImage}
          displayPrice={displayPrice}
          availableStock={availableStock}
          isOutOfStock={isOutOfStock}
          selectedOptions={selectedOptions}
          onSelectOption={handleSelectOption}
          quantity={quantity}
          onIncrementQty={incrementQty}
          onDecrementQty={decrementQty}
          onAddToCart={handleAddToCart}
          isWishlisted={isInWishlist(product.id)}
          onToggleWishlist={() => toggleWishlist(product)}
          isPremium={isPremium}
        />

        <ProductSpotlightTabs
          product={product}
          displayImage={displayImage}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isPremium={isPremium}
        />

        <RelatedProductsSection
          products={relatedProducts}
          isPremium={isPremium}
        />
      </div>
    </div>
  );
}
