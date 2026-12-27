import { Plus_Jakarta_Sans, Cormorant_Garamond, Caveat } from "next/font/google";
import "./globals.css";
import "aos/dist/aos.css";
import Navbar from "@/components/layout/Navbar";
import TaglineMarquee from "@/components/layout/TaglineMarquee";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/ui/Preloader";
import { LayoutProvider } from "@/context/LayoutContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartWishlistProvider } from "@/context/CartWishlistContext";

import { SITE_URL, SITE_NAME } from "@/utils/seoCatalog";

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Leaves — Professional Salon & At-Home Skin Care and Hair Care",
    template: "%s | Leaves Herbal",
  },
  description:
    "Affordable salon-grade facial kits, bleach creams, Korean Rice Water & Vitamin C pouches, keratin hair masks, and cream developers (₹170–₹649) for parlors & home care.",
  keywords: [
    "Leaves",
    "Leaves Herbal",
    "leavesherbal",
    "Colorier Leaves",
    "Colorier Leaves Herbals",
    "Leaves cosmetics India",
    "Leaves skincare",
    "Leaves hair care",
    "M.R. Herbal Care",
    "facial kit",
    "facial kits India",
    "salon facial kit",
    "parlor facial kit",
    "at-home facial kit",
    "single use facial pouch",
    "travel friendly facial pouch",
    "6 in 1 facial kit",
    "Korean Glass Skin facial",
    "Korean Rice Water facial kit",
    "Korean Shine Pro",
    "Gold facial kit",
    "Diamond radiance facial kit",
    "Cabernet Red Wine facial kit",
    "Hydra infusion facial kit",
    "Vitamin C whitening facial kit",
    "De-Tan facial kit",
    "Instaglow facial kit",
    "algae peel off mask",
    "Vitamin C peel off mask 25g",
    "seaweed collagen mask",
    "hydra boost mask",
    "bleach cream",
    "face bleach cream",
    "salon bleach cream",
    "Mango bleach cream",
    "Fruit bleach cream",
    "Oxy bleach cream",
    "Gold bleach cream",
    "De-Tan bleach cream",
    "Rice Water shiner bleach",
    "300g bleach cream",
    "520g bleach cream",
    "keratin hair mask",
    "keratin strengthening hair mask",
    "keratin hair spa shampoo",
    "argan oil hair mask",
    "cream hair developer",
    "hair colour developer",
    "Vol 10 developer",
    "Vol 20 developer",
    "Vol 30 developer",
    "Vol 40 developer",
    "500ml hair mask",
    "1000ml shampoo",
    "salon back bar hair care",
    "manicure pedicure kit",
    "Korean rice water mani pedi cure",
    "5 step pedicure kit",
    "d-tan pack",
    "sea salt scrub",
    "affordable salon cosmetics India",
    "beauty parlor wholesale packs",
    "salons and home beauty care",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Leaves — Professional Salon & At-Home Skin Care and Hair Care",
    description:
      "Shop Leaves affordable salon-grade facial kits, bleach creams, keratin hair masks, cream developers & single-use pouches (₹170–₹649) for parlors and home care.",
    images: [
      {
        url: "/banner-1.webp",
        width: 1200,
        height: 630,
        alt: "Leaves — Professional Salon & At-Home Skin Care and Hair Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leaves — Professional Salon & At-Home Skin Care and Hair Care",
    description:
      "Affordable salon-grade facial kits, bleach creams, keratin hair masks & developers (₹170–₹649) for parlors & home care.",
    images: ["/banner-1.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "sjypC-fx11-7V4Yi6_Hf5KewuOgLBXO4BPGUZfaCUuk",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Leaves Herbal (Colorier Leaves)",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description:
        "Leaves — Professional Salon & At-Home Skin Care and Hair Care. Affordable parlor-grade facial kits, bleach creams, keratin hair masks, and cream developers.",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9711110433",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/shop/?search={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className={`${plusJakartaSans.className} min-h-full flex flex-col bg-[#FDFBF7] text-zinc-900 font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
        <LayoutProvider>
          <AuthProvider>
            <CartWishlistProvider>
              <Preloader />
              <Navbar />
              <main className="flex-grow">
                {children}
              </main>
              <TaglineMarquee />
              <Footer />
            </CartWishlistProvider>
          </AuthProvider>
        </LayoutProvider>
      </body>
    </html>
  );
}
