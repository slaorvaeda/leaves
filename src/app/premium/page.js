"use client";

import HeroSlider from "@/components/home/HeroSlider";
import GoldLineup from "@/components/home/GoldLineup";
import CircularCategories from "@/components/home/CircularCategories";
import Bestsellers from "@/components/home/Bestsellers";
import BrandBadges from "@/components/home/BrandBadges";
import NewArrivals from "@/components/home/NewArrivals";
import FrequentlyBought from "@/components/home/FrequentlyBought";
import CustomerVideos from "@/components/home/CustomerVideos";
import PartnerBrands from "@/components/home/PartnerBrands";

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
