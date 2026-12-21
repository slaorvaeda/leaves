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
  title: "Colorier Leaves | Premium Skincare & Salon Nail Care",
  description: "Experience salon-quality manicure, pedicure, and dermatologist-recommended skin care treatments at home.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className={`${plusJakartaSans.className} min-h-full flex flex-col bg-[#FDFBF7] text-zinc-900 font-sans antialiased`}>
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
