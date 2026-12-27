"use client";

import dynamic from "next/dynamic";
import HeroSlider from "@/components/home/HeroSlider";
import CircularCategories from "@/components/home/CircularCategories";
import PartnerBrands from "@/components/home/PartnerBrands";
import Bestsellers from "@/components/home/Bestsellers";
import AboutStorySplit from "@/components/home/AboutStorySplit";
import ScatteredReviews from "@/components/home/ScatteredReviews";
import { CarouselSectionSkeleton } from "@/components/ui/Skeletons";

const NewArrivals = dynamic(() => import("@/components/home/NewArrivals"), {
  ssr: false,
  loading: () => <CarouselSectionSkeleton isPremium={false} />,
});

const FrequentlyBought = dynamic(() => import("@/components/home/FrequentlyBought"), {
  ssr: false,
  loading: () => <CarouselSectionSkeleton isPremium={false} />,
});

// Hidden for now — restore dynamic import + JSX below to re-enable CustomerVideos
// const CustomerVideos = dynamic(() => import("@/components/home/CustomerVideos"), {
//   ssr: false,
//   loading: () => <div className="h-[540px] w-full bg-[#FDFBF7] animate-pulse" />,
// });

export default function Home() {
  const isPremium = false;

  return (
    <div className="min-h-screen transition-colors duration-500 bg-[#FDFBF7] text-zinc-900">
      <h1 className="sr-only">
        Leaves — Professional Salon &amp; At-Home Skin Care and Hair Care
      </h1>
      <HeroSlider isPremium={isPremium} />
      <CircularCategories isPremium={isPremium} />
      <PartnerBrands isPremium={isPremium} />
      <Bestsellers isPremium={isPremium} />
      <AboutStorySplit isPremium={isPremium} />
      <NewArrivals isPremium={isPremium} />
      <FrequentlyBought isPremium={isPremium} />
      {/* <CustomerVideos isPremium={isPremium} /> */}
      <ScatteredReviews isPremium={isPremium} />
    </div>
  );
}
