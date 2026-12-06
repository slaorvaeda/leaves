"use client";

import HeroSlider from "@/components/home/HeroSlider";
import CircularCategories from "@/components/home/CircularCategories";
import Bestsellers from "@/components/home/Bestsellers";
import BrandBadges from "@/components/home/BrandBadges";
import NewArrivals from "@/components/home/NewArrivals";
import FrequentlyBought from "@/components/home/FrequentlyBought";
import CustomerVideos from "@/components/home/CustomerVideos";
import PartnerBrands from "@/components/home/PartnerBrands";

export default function Home() {
  const isPremium = false;

  return (
    <div className="min-h-screen transition-colors duration-500 bg-[#FDFBF7] text-zinc-900">
      <HeroSlider isPremium={isPremium} />
      <CircularCategories isPremium={isPremium} />
      <PartnerBrands isPremium={isPremium} />
      <Bestsellers isPremium={isPremium} />
      <BrandBadges isPremium={isPremium} />
      <NewArrivals isPremium={isPremium} />
      <FrequentlyBought isPremium={isPremium} />
      <CustomerVideos isPremium={isPremium} />
    </div>
  );
}
