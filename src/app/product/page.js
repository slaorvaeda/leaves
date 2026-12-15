"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductDetail from "@/components/shop/ProductDetail";
import { ProductDetailSkeleton } from "@/components/ui/Skeletons";

function ProductQueryContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  if (!id) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FDFBF7] text-zinc-600 text-sm">
        Product ID is missing. Please return to the shop.
      </div>
    );
  }

  return <ProductDetail productId={id} isPremium={false} />;
}

export default function ProductFallbackPage() {
  return (
    <Suspense fallback={<ProductDetailSkeleton isPremium={false} />}>
      <ProductQueryContent />
    </Suspense>
  );
}
