"use client";

import dynamic from "next/dynamic";
import HeroSlider from "@/components/home/HeroSlider";
import GoldLineup from "@/components/home/GoldLineup";
import CircularCategories from "@/components/home/CircularCategories";
import PartnerBrands from "@/components/home/PartnerBrands";
import Bestsellers from "@/components/home/Bestsellers";
import { CarouselSectionSkeleton } from "@/components/ui/Skeletons";

const BrandBadges = dynamic(() => import("@/components/home/BrandBadges"), {
  ssr: false,
  loading: () => <div className="h-32 w-full bg-zinc-950 animate-pulse" />,
});

const NewArrivals = dynamic(() => import("@/components/home/NewArrivals"), {
  ssr: false,
  loading: () => <CarouselSectionSkeleton isPremium={true} />,
});

const FrequentlyBought = dynamic(() => import("@/components/home/FrequentlyBought"), {
  ssr: false,
  loading: () => <CarouselSectionSkeleton isPremium={true} />,
});

const CustomerVideos = dynamic(() => import("@/components/home/CustomerVideos"), {
  ssr: false,
  loading: () => <div className="h-[540px] w-full bg-zinc-950 animate-pulse" />,
});

export default function PremiumHome() {
  const isPremium = true;

  return (
    <div className="min-h-screen transition-colors duration-500 bg-zinc-950 text-white">
      <HeroSlider isPremium={isPremium} />
      <GoldLineup />
      <CircularCategories />
      <PartnerBrands isPremium={isPremium} />
      <Bestsellers isPremium={isPremium} />
      <BrandBadges isPremium={isPremium} />
      <NewArrivals isPremium={isPremium} />
      <FrequentlyBought isPremium={isPremium} />
      <CustomerVideos isPremium={isPremium} />
    </div>
  );
}
