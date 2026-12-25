import ShopPage from "@/components/shop/ShopPage";

export const metadata = {
  title: "Shop Facial Kits, Bleach Creams & Salon Hair Care",
  description:
    "Explore Leaves salon-grade & at-home skincare and hair care (₹170–₹649): Gold, Diamond, Fruit, Oxy & De-Tan bleach creams, Korean Rice Water & Vitamin C facial kits, keratin hair masks & developers.",
  alternates: {
    canonical: "/shop/",
  },
  openGraph: {
    title: "Shop Facial Kits, Bleach Creams & Salon Hair Care | Leaves Herbal",
    description:
      "Affordable salon-grade facial kits, bleach creams, keratin masks, and single-use pouches for parlors and everyday home beauty.",
    url: "/shop/",
  },
};

export default function Page() {
  return <ShopPage isPremium={false} />;
}
