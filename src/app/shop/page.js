import ShopPage from "@/components/shop/ShopPage";

export const metadata = {
  title: "Shop Facial Kits, Bleach Creams & Salon Hair Care",
  description:
    "Explore Leaves salon-grade & at-home skincare and hair care (₹170–₹649): Gold, Diamond, Fruit, Oxy & De-Tan bleach creams, Korean Rice Water & Vitamin C facial kits, keratin hair masks & developers.",
  keywords: [
    "Leaves Herbal shop",
    "buy facial kits online India",
    "buy bleach cream online",
    "Korean Rice Water facial kit",
    "Vitamin C algae mask",
    "De-Tan bleach cream",
    "Gold facial kit",
    "Diamond facial kit",
    "Fruit bleach cream",
    "Oxy bleach cream",
    "Mango bleach cream",
    "keratin hair mask 500ml",
    "hair spa shampoo",
    "cream developer Vol 10 20 30 40",
    "salon parlor cosmetics wholesale",
    "manicure pedicure pouch kit",
  ],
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
