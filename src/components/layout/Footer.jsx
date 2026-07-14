"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLayout } from "@/context/LayoutContext";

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
    <footer className={`bg-zinc-950 text-zinc-400 border-t transition-colors duration-500 ${
      isPremium ? "border-amber-500/25" : "border-zinc-900"
    }`}>
      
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
                alt="Colorier Leaves Logo"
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
            <p className="text-xs text-zinc-500 leading-relaxed">
              Colorier Leaves delivers high-end, premium skincare and salon-quality manicures & pedicures, trusted by beauticians and skincare enthusiasts worldwide.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              <a href="#" className={`p-2 bg-zinc-900 rounded-full transition-colors text-zinc-500 ${
                isPremium ? "hover:bg-amber-500/10 hover:text-amber-400" : "hover:bg-[#1e5f5a]/30 hover:text-white"
              }`} aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className={`p-2 bg-zinc-900 rounded-full transition-colors text-zinc-500 ${
                isPremium ? "hover:bg-amber-500/10 hover:text-amber-400" : "hover:bg-[#1e5f5a]/30 hover:text-white"
              }`} aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className={`p-2 bg-zinc-900 rounded-full transition-colors text-zinc-500 ${
                isPremium ? "hover:bg-amber-500/10 hover:text-amber-400" : "hover:bg-[#1e5f5a]/30 hover:text-white"
              }`} aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Skincare categories */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-wider uppercase mb-5">
              Skincare
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/shop?category=cleansers" className="hover:text-white transition-colors">
                  Cleansers & Washes
                </Link>
              </li>
              <li>
                <Link href="/shop?category=toners" className="hover:text-white transition-colors">
                  Toners & Face Mists
                </Link>
              </li>
              <li>
                <Link href="/shop?category=serums" className="hover:text-white transition-colors">
                  Face Serums & Treatment Oils
                </Link>
              </li>
              <li>
                <Link href="/shop?category=moisturizers" className="hover:text-white transition-colors">
                  Moisturizers & Creams
                </Link>
              </li>
              <li>
                <Link href="/shop?category=sunscreen" className="hover:text-white transition-colors">
                  Daily SPF Protection
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Manicure & Pedicure */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-wider uppercase mb-5">
              Nail & Salon Care
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/shop?category=nail-care" className="hover:text-white transition-colors">
                  Nail Lacquers & Top Coats
                </Link>
              </li>
              <li>
                <Link href="/shop?category=manicure" className="hover:text-white transition-colors">
                  Manicure Grooming Kits
                </Link>
              </li>
              <li>
                <Link href="/shop?category=pedicure" className="hover:text-white transition-colors">
                  Pedicure Soaking Salts
                </Link>
              </li>
              <li>
                <Link href="/shop?category=tools" className="hover:text-white transition-colors">
                  Professional Metal Files & Clippers
                </Link>
              </li>
              <li>
                <Link href="/shop?category=combos" className="hover:text-white transition-colors">
                  Gift & Salon Starter Packs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact/Help info */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-wider uppercase mb-5">
              Customer Support
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/support/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/support/shipping" className="hover:text-white transition-colors">
                  Shipping & Delivery Info
                </Link>
              </li>
              <li>
                <Link href="/support/returns" className="hover:text-white transition-colors">
                  Hassle-Free Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/support/salon-locator" className="hover:text-white transition-colors">
                  Find an Partner Salon
                </Link>
              </li>
              <li className={`text-[11px] mt-4 pt-2 border-t text-zinc-500 ${
                isPremium ? "border-zinc-900" : "border-zinc-900"
              }`}>
                Email: <span className="text-zinc-400">info@colorierleaves.com</span><br/>
                Call: <span className="text-zinc-400">+1 (800) 555-0199</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom copyright / policy bar */}
      <div className={`border-t py-6 bg-zinc-950 transition-colors duration-500 ${
        isPremium ? "border-zinc-900/80" : "border-zinc-900"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} Colorier Leaves. All rights reserved.
          </div>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Preferences
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
