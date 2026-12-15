"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductDetail from "@/components/shop/ProductDetail";
import { ProductDetailSkeleton } from "@/components/ui/Skeletons";

function PremiumProductQueryContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  if (!id) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-zinc-950 text-zinc-400 text-sm">
        Product ID is missing. Please return to the shop.
      </div>
    );
  }

  return <ProductDetail productId={id} isPremium={true} />;
}

export default function PremiumProductFallbackPage() {
  return (
    <Suspense fallback={<ProductDetailSkeleton isPremium={true} />}>
      <PremiumProductQueryContent />
    </Suspense>
  );
}
