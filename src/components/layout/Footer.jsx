"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLayout } from "@/context/LayoutContext";

/**
 * Decorative multi-thread botanical embroidery overlay for the dark footer.
 */
function FooterEmbroidery({ isPremium }) {
  const leafThread = isPremium ? "#fbbf24" : "#3b9f93";
  const blossomThread = isPremium ? "#fde68a" : "#ea580c";
  const goldThread = isPremium ? "#f59e0b" : "#E6BE8A";

  const renderCornerBouquet = (mirrored = false) => (
    <svg
      viewBox="0 0 320 280"
      fill="none"
      className={`absolute bottom-0 ${
        mirrored ? "right-0 -scale-x-100" : "left-0"
      } w-56 h-48 sm:w-72 sm:h-64 opacity-60`}
    >
      {/* Sweeping stems + running stitch shadow */}
      <path
        d="M12 268 C58 214, 112 162, 186 72"
        stroke={goldThread}
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 264 C66 210, 118 158, 188 78"
        stroke={leafThread}
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      <path
        d="M72 214 C128 220, 184 204, 244 162"
        stroke={goldThread}
        strokeOpacity="0.38"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M42 238 C32 178, 44 128, 72 82"
        stroke={leafThread}
        strokeOpacity="0.35"
        strokeWidth="1.1"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />

      {/* Satin-stitched veined leaves */}
      <path
        d="M148 118 C176 104, 192 74, 174 56 C154 70, 142 96, 148 118 Z"
        fill={leafThread}
        fillOpacity="0.14"
        stroke={leafThread}
        strokeOpacity="0.5"
        strokeWidth="1.25"
      />
      <path
        d="M150 114 L172 62 M156 98 L166 90 M162 84 L170 77"
        stroke={goldThread}
        strokeOpacity="0.38"
        strokeWidth="0.95"
        strokeLinecap="round"
      />

      <path
        d="M112 164 C88 140, 56 138, 44 158 C62 174, 92 176, 112 164 Z"
        fill={leafThread}
        fillOpacity="0.14"
        stroke={leafThread}
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />
      <path d="M108 162 L52 156" stroke={goldThread} strokeOpacity="0.35" strokeWidth="0.9" strokeLinecap="round" />

      <path
        d="M132 152 C164 148, 186 124, 176 104 C152 110, 136 130, 132 152 Z"
        fill={goldThread}
        fillOpacity="0.12"
        stroke={goldThread}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path d="M136 148 L170 110" stroke={goldThread} strokeOpacity="0.32" strokeWidth="0.9" strokeLinecap="round" />

      <path
        d="M168 206 C188 186, 188 160, 166 154 C154 170, 156 190, 168 206 Z"
        fill={leafThread}
        fillOpacity="0.12"
        stroke={leafThread}
        strokeOpacity="0.42"
        strokeWidth="1.15"
      />
      <path
        d="M214 184 C236 188, 256 174, 252 154 C234 156, 218 170, 214 184 Z"
        fill={goldThread}
        fillOpacity="0.12"
        stroke={goldThread}
        strokeOpacity="0.42"
        strokeWidth="1.15"
      />

      {/* Primary 6-Petal Blossom with French-Knot Cluster */}
      <g transform="translate(96 196)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path
              d="M0 -6 C8 -22, -8 -22, 0 -6 Z"
              fill={blossomThread}
              fillOpacity="0.2"
              stroke={blossomThread}
              strokeOpacity="0.6"
              strokeWidth="1.15"
            />
            <path d="M0 -9 L0 -16" stroke={goldThread} strokeOpacity="0.5" strokeWidth="0.9" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="0" cy="0" r="4.5" fill={goldThread} fillOpacity="0.35" stroke={goldThread} strokeOpacity="0.7" strokeWidth="1" />
        <circle cx="-1.8" cy="-1.2" r="1.2" fill={blossomThread} fillOpacity="0.8" />
        <circle cx="2" cy="-1" r="1.2" fill={blossomThread} fillOpacity="0.8" />
        <circle cx="0" cy="2" r="1.2" fill={blossomThread} fillOpacity="0.8" />
      </g>

      {/* Upper Tip Wildflower */}
      <g transform="translate(190 66)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 -4 C5 -14, -5 -14, 0 -4 Z"
            transform={`rotate(${deg})`}
            fill={blossomThread}
            fillOpacity="0.2"
            stroke={blossomThread}
            strokeOpacity="0.55"
            strokeWidth="1.05"
          />
        ))}
        <circle cx="0" cy="0" r="2.6" fill={goldThread} fillOpacity="0.8" />
      </g>

      {/* Side Bud Blossom */}
      <g transform="translate(72 80)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 -3 C4 -11, -4 -11, 0 -3 Z"
            transform={`rotate(${deg})`}
            fill={goldThread}
            fillOpacity="0.18"
            stroke={goldThread}
            strokeOpacity="0.55"
            strokeWidth="1"
          />
        ))}
        <circle cx="0" cy="0" r="2" fill={blossomThread} fillOpacity="0.8" />
      </g>

      {/* French-Knot Berries & Cross-Stitches */}
      <circle cx="212" cy="116" r="2.1" fill={blossomThread} fillOpacity="0.6" />
      <circle cx="222" cy="126" r="1.7" fill={goldThread} fillOpacity="0.65" />
      <circle cx="144" cy="236" r="2.1" fill={blossomThread} fillOpacity="0.55" />
      <circle cx="156" cy="242" r="1.6" fill={leafThread} fillOpacity="0.55" />
      <path d="M52 114 L58 120 M58 114 L52 120" stroke={goldThread} strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
      <path d="M254 198 L260 204 M260 198 L254 204" stroke={blossomThread} strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${
        isPremium ? "opacity-40" : "opacity-55"
      }`}
    >
      {/* Top & bottom stitched dashed hem lines */}
      <div
        className={`absolute inset-x-4 sm:inset-x-8 top-2 border-t border-dashed ${
          isPremium ? "border-amber-400/20" : "border-[#E6BE8A]/20"
        }`}
      />
      <div
        className={`absolute inset-x-4 sm:inset-x-8 bottom-2 border-b border-dashed ${
          isPremium ? "border-amber-400/20" : "border-[#E6BE8A]/20"
        }`}
      />
      {renderCornerBouquet(false)}
      {renderCornerBouquet(true)}
    </div>
  );
}

export default function Footer() {
  const { isPremium } = useLayout();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className={`relative overflow-hidden bg-zinc-950 text-zinc-400 border-t transition-colors duration-500 ${
      isPremium ? "border-amber-500/25" : "border-zinc-900"
    }`}>
      <FooterEmbroidery isPremium={isPremium} />

      <div className="relative z-10">
      
      {/* Top Newsletter / Value Bar */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b transition-colors duration-500 ${
        isPremium ? "border-zinc-900/80" : "border-zinc-900"
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-white text-lg font-semibold tracking-wide">
              {isPremium ? "Join the Colorier Leaves Premium Circle" : "Join the Colorier Leaves Club"}
            </h3>
            <p className="text-zinc-400 text-xs mt-1 max-w-md">
              Receive updates on new arrivals, exclusive professional training guides, and members-only offers.
            </p>
          </div>
          <div>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md md:ml-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`flex-grow px-4 py-2 text-xs bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-1 transition-all ${
                  isPremium 
                    ? "focus:ring-amber-400 focus:border-amber-400" 
                    : "focus:ring-orange-500 focus:border-orange-500"
                }`}
              />
              <button
                type="submit"
                className={`px-5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  isPremium 
                    ? "bg-amber-400 text-zinc-950 hover:bg-amber-500" 
                    : "bg-orange-600 text-white hover:bg-orange-700"
                }`}
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className={`text-[11px] mt-2 font-medium ${isPremium ? "text-amber-400" : "text-[#3b9f93]"}`}>
                Thank you! You have been successfully subscribed to our newsletter.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          
          {/* Column 1: Brand details */}
          <div className="flex flex-col gap-4">
            <div className="relative w-28 h-10 transition-all">
              <Image
                src={isPremium ? "/professtional.png" : "/logo.png"}
                alt="Leaves — Professional Salon & At-Home Skin Care and Hair Care"
                fill
                className="object-contain"
                sizes="112px"
                style={{
                  filter: isPremium 
                    ? "sepia(1) saturate(6) hue-rotate(5deg) brightness(0.95) contrast(1.1) drop-shadow(0 0 4px rgba(212,175,55,0.2))" 
                    : "sepia(1) saturate(0) brightness(5) opacity(0.8)"
                }}
              />
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Leaves — Professional Salon &amp; At-Home Skin Care and Hair Care. Affordable parlor-grade facial kits, bleach creams, keratin hair masks, developers &amp; single-use pouches (₹170–₹649).
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              <a href="https://www.leavesherbal.com/" className={`p-2 bg-zinc-900 rounded-full transition-colors text-zinc-500 ${
                isPremium ? "hover:bg-amber-500/10 hover:text-amber-400" : "hover:bg-[#1e5f5a]/30 hover:text-white"
              }`} aria-label="Leaves Herbal Website">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="https://www.leavesherbal.com/shop/" className={`p-2 bg-zinc-900 rounded-full transition-colors text-zinc-500 ${
                isPremium ? "hover:bg-amber-500/10 hover:text-amber-400" : "hover:bg-[#1e5f5a]/30 hover:text-white"
              }`} aria-label="Leaves Herbal Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.leavesherbal.com/shop/?category=Skin%20Care" className={`p-2 bg-zinc-900 rounded-full transition-colors text-zinc-500 ${
                isPremium ? "hover:bg-amber-500/10 hover:text-amber-400" : "hover:bg-[#1e5f5a]/30 hover:text-white"
              }`} aria-label="Leaves Herbal Shop">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Facial Kits & Bleach Creams */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-wider uppercase mb-5">
              Facial Kits &amp; Bleach
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/shop?category=Skin%20Care" className="hover:text-white transition-colors">
                  All Skin Care Formulas
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Facial" className="hover:text-white transition-colors">
                  Gold, Diamond &amp; Salon Facial Kits
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Bleach" className="hover:text-white transition-colors">
                  De-Tan, Fruit &amp; Oxy Bleach Creams
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Korean" className="hover:text-white transition-colors">
                  Korean Rice Water &amp; Shine Pro
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Vitamin%20C" className="hover:text-white transition-colors">
                  Vitamin C &amp; Hydra Masks (25g Pouches)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Professional Hair & Body Care */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-wider uppercase mb-5">
              Hair Care &amp; Parlor Packs
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/shop?category=Hair%20Care" className="hover:text-white transition-colors">
                  All Professional Hair Care
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Keratin" className="hover:text-white transition-colors">
                  Keratin &amp; Argan Oil Hair Masks
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Developer" className="hover:text-white transition-colors">
                  Cream Hair Developers (Vol 10–40)
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Shampoo" className="hover:text-white transition-colors">
                  Salon Back-Bar Shampoos (500ml–1L)
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Body%20Care" className="hover:text-white transition-colors">
                  Body Scrubs &amp; Mani-Pedi Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Brand & Customer Care */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-wider uppercase mb-5">
              Leaves Herbal &amp; Support
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Browse Full Catalog (₹170–₹649)
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About Colorier Leaves
                </Link>
              </li>
              <li>
                <Link href="/shop?search=Pouch" className="hover:text-white transition-colors">
                  Single-Use Travel Pouches
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-white transition-colors">
                  Product Sitemap
                </Link>
              </li>
              <li className={`text-[11px] mt-4 pt-2 border-t text-zinc-400 leading-relaxed ${
                isPremium ? "border-zinc-900" : "border-zinc-900"
              }`}>
                <span className="text-zinc-300 font-medium">M.R. Herbal Care</span><br />
                Bawana, New Delhi - 110039, India<br />
                Customer Care: <span className="text-zinc-300">+91 97111 10433</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom copyright / policy bar */}
      <div className={`border-t py-6 bg-zinc-950/60 transition-colors duration-500 ${
        isPremium ? "border-zinc-900/80" : "border-zinc-900"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} Leaves Herbal (Colorier Leaves). All rights reserved.
          </div>
          <div className="flex gap-4">
            <Link href="/shop" className="hover:text-white transition-colors">
              Shop Catalog
            </Link>
            <Link href="/robots.txt" className="hover:text-white transition-colors">
              Robots
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
      </div>

    </footer>
  );
}
