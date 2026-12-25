"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLayout } from "@/context/LayoutContext";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { useAuth } from "@/context/AuthContext";
import { FEATURES } from "@/config/features";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  { name: "HOME", href: "/" },
  {
    name: "SKIN CARE",
    href: "#",
    dropdown: [
      { name: "Cleansers & Washes", href: "/shop?category=cleansers" },
      { name: "Toners & Mists", href: "/shop?category=toners" },
      { name: "Serums & Oils", href: "/shop?category=serums" },
      { name: "Moisturizers", href: "/shop?category=moisturizers" },
      { name: "Sun Protection", href: "/shop?category=sunscreen" },
    ],
  },
  {
    name: "BODY CARE",
    href: "#",
    dropdown: [
      { name: "Body Washes", href: "/shop?category=body-washes" },
      { name: "Body Lotions", href: "/shop?category=lotions" },
      { name: "Scrubs & Exfoliators", href: "/shop?category=scrubs" },
      { name: "Hand, Foot & Nail Kits", href: "/shop?category=hand-foot" },
    ],
  },
  {
    name: "HAIR CARE",
    href: "/shop?category=Hair%20Care",
    dropdown: [
      { name: "Hair Colour Developers", href: "/shop?category=Hair%20Care" },
      { name: "Hair Masks", href: "/shop?category=Hair%20Care" },
      { name: "Hair Shampoos", href: "/shop?category=Hair%20Care" },
    ],
  },
];

const DEALS = [
  "✨ Use code LEAVES10 for 10% off your first purchase! ✨",
  "🚚 Free standard shipping on all orders over ₹999! 🚚",
  "🎁 Buy any 2 manicure/pedicure products and get a free nail file! 🎁",
];

const PREMIUM_DEALS = [
  "👑 VIP MEMBERSHIP ACTIVE: 15% SITEWIDE DISCOUNT APPLIED AUTOMATICALLY 👑",
  "✨ FREE 24-HOUR EXPRESS DELIVERY ACTIVATED FOR ALL YOUR ORDERS ✨",
  "📞 COMPLIMENTARY Skincare Helpline now active: Talk to a specialist 24/7! 📞",
];

const PLACEHOLDERS = [
  "Search Face Serums...",
  "Search Manicure Kits...",
  "Search Body Lotions...",
  "Search Nail Lacquers...",
  "Search Colorier Leaves...",
];

/**
 * Decorative symmetrical botanical embroidery along the navbar edges and bottom hem.
 */
function NavbarEmbroidery({ isPremium }) {
  const leafThread = isPremium ? "#fbbf24" : "#1e5f5a";
  const blossomThread = isPremium ? "#fde68a" : "#c26a2d";
  const goldThread = isPremium ? "#f59e0b" : "#b88a36";

  const renderEdgeVine = (mirrored = false) => (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      className={`hidden md:block absolute top-0 ${
        mirrored ? "right-0 -scale-x-100" : "left-0"
      } h-full w-48 lg:w-64 opacity-70`}
    >
      {/* Sweeping botanical stem + running stitch shadow */}
      <path
        d="M8 94 C44 82, 74 58, 128 38 C162 25, 198 24, 242 32"
        stroke={leafThread}
        strokeOpacity="0.4"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12 98 C48 86, 78 62, 132 42 C164 30, 198 29, 238 36"
        stroke={goldThread}
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />

      {/* Satin-stitched veined leaves */}
      <path
        d="M42 74 C26 62, 26 42, 42 36 C54 46, 54 62, 42 74 Z"
        fill={leafThread}
        fillOpacity="0.12"
        stroke={leafThread}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path d="M42 70 L42 40 M36 58 L42 53 M37 49 L42 45" stroke={leafThread} strokeOpacity="0.32" strokeWidth="0.9" strokeLinecap="round" />

      <path
        d="M68 62 C78 44, 98 38, 110 50 C98 62, 82 68, 68 62 Z"
        fill={leafThread}
        fillOpacity="0.12"
        stroke={leafThread}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path d="M72 60 L104 49" stroke={leafThread} strokeOpacity="0.32" strokeWidth="0.9" strokeLinecap="round" />

      <path
        d="M124 38 C114 22, 122 6, 138 8 C144 20, 136 32, 124 38 Z"
        fill={leafThread}
        fillOpacity="0.11"
        stroke={leafThread}
        strokeOpacity="0.42"
        strokeWidth="1.15"
      />
      <path d="M126 35 L136 12" stroke={leafThread} strokeOpacity="0.3" strokeWidth="0.9" strokeLinecap="round" />

      <path
        d="M168 27 C178 12, 196 10, 206 20 C194 30, 180 32, 168 27 Z"
        fill={leafThread}
        fillOpacity="0.11"
        stroke={leafThread}
        strokeOpacity="0.4"
        strokeWidth="1.1"
      />

      {/* Lazy-daisy floral blossom */}
      <g transform="translate(88 28)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M0 -4 C4 -13, -4 -13, 0 -4 Z"
            transform={`rotate(${deg})`}
            fill={blossomThread}
            fillOpacity="0.18"
            stroke={blossomThread}
            strokeOpacity="0.52"
            strokeWidth="1"
          />
        ))}
        <circle cx="0" cy="0" r="2.6" fill={goldThread} fillOpacity="0.75" />
      </g>

      {/* Secondary bud blossom & French knots */}
      <g transform="translate(216 32)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 -3 C3 -10, -3 -10, 0 -3 Z"
            transform={`rotate(${deg})`}
            fill={goldThread}
            fillOpacity="0.18"
            stroke={goldThread}
            strokeOpacity="0.5"
            strokeWidth="0.9"
          />
        ))}
        <circle cx="0" cy="0" r="2" fill={blossomThread} fillOpacity="0.75" />
      </g>

      <circle cx="24" cy="84" r="2" fill={blossomThread} fillOpacity="0.55" />
      <circle cx="152" cy="46" r="1.8" fill={goldThread} fillOpacity="0.6" />
      <circle cx="244" cy="24" r="1.7" fill={blossomThread} fillOpacity="0.5" />
    </svg>
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${
        isPremium ? "opacity-40" : "opacity-80"
      }`}
    >
      {/* Delicate bottom stitched hem line */}
      <div
        className={`absolute inset-x-4 sm:inset-x-8 bottom-1 border-b border-dashed ${
          isPremium ? "border-amber-400/25" : "border-[#c26a2d]/25"
        }`}
      />
      {renderEdgeVine(false)}
      {renderEdgeVine(true)}
    </div>
  );
}

export default function Navbar() {
  const { isPremium } = useLayout();
  const { cart, wishlist } = useCartWishlist();
  const { isAuthenticated, customer, logout } = useAuth();
  const router = useRouter();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      const searchTarget = isPremium 
        ? `/premium/shop?search=${encodeURIComponent(searchQuery)}` 
        : `/shop?search=${encodeURIComponent(searchQuery)}`;
      router.push(searchTarget);
      setSearchExpanded(false);
      setSearchQuery("");
    }
  };

  const cartLink = isPremium ? "/premium/cart" : "/cart";
  const wishlistLink = isPremium ? "/premium/wishlist" : "/wishlist";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [showBulletin, setShowBulletin] = useState(true);
  const [currentDeal, setCurrentDeal] = useState(0);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const searchInputRef = useRef(null);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  // Auto-focus search input when expanded
  useEffect(() => {
    if (searchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchExpanded]);

  // Cycle through animated search placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Cycle through deals banner messages
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDeal((prev) => (prev + 1) % DEALS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Monitor scroll for floating navbar and auto-hide on scroll down / show on scroll up
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setScrolled(currentY > 20);

      if (currentY <= 80) {
        setNavVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) < 8) return;

      if (delta > 0) {
        setNavVisible(false);
        setActiveDropdown(null);
      } else {
        setNavVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isNavHidden = !navVisible && !mobileMenuOpen && !profileOpen && !searchExpanded;

  return (
    <>
      {showBulletin && (
        <div className={`text-[10px] sm:text-xs font-semibold py-2 px-8 text-center tracking-wider relative flex items-center justify-center select-none z-50 transition-all duration-300 ${
          isPremium 
            ? "bg-gradient-to-r from-zinc-950 via-amber-950 to-zinc-950 text-amber-400 border-b border-amber-500/20" 
            : "bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-sm"
        }`}>
          <span className="animate-pulse">
            {isPremium ? PREMIUM_DEALS[currentDeal] : DEALS[currentDeal]}
          </span>
          <button
            onClick={() => setShowBulletin(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/75 hover:text-white transition-colors p-1"
            aria-label="Dismiss announcement"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ease-in-out ${
          isNavHidden ? "-translate-y-full pointer-events-none" : "translate-y-0"
        } ${
          isPremium
            ? scrolled
              ? "bg-black/95 backdrop-blur-md shadow-lg pt-2 pb-1.5 border-b border-amber-500/20"
              : "bg-black pt-3 pb-2 border-b border-amber-500/10"
            : scrolled
              ? "bg-[#FDFBF7]/95 backdrop-blur-md shadow-md pt-2 pb-1.5 border-b border-zinc-100"
              : "bg-[#FDFBF7] pt-3 pb-2 border-b border-zinc-100"
        }`}
      >
      <NavbarEmbroidery isPremium={isPremium} />
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        {/* Top Row: Spacer/Mobile Menu (left) | Centered Logo (center) | Action Icons (right) */}
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4 min-h-14">
          {/* Left cell: Mobile Hamburger on < lg, spacer on desktop */}
          <div className="flex items-center justify-self-start">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`p-1.5 rounded-full lg:hidden transition-all duration-200 ${
                isPremium
                  ? "text-zinc-300 hover:text-amber-400 hover:bg-amber-500/10"
                  : "text-zinc-600 hover:text-[#1e5f5a] hover:bg-[#1e5f5a]/5"
              }`}
              aria-label="Open main menu"
            >
              <svg
                className="w-6 h-6 stroke-[1.75]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>

          {/* Center Logo Section */}
          <div className="flex-shrink-0 flex items-center justify-center justify-self-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className={`relative transition-all duration-300 group-hover:scale-[1.02] ${
                scrolled ? "w-32 h-12" : "w-36 h-14 sm:h-16"
              }`}>
                <Image
                  src={isPremium ? "/professtional.png" : "/logo.png"}
                  alt="Colorier Leaves"
                  fill
                  priority
                  className="object-contain"
                  sizes="144px"
                  style={{
                    filter: isPremium 
                      ? "sepia(1) saturate(6) hue-rotate(5deg) brightness(0.95) contrast(1.1) drop-shadow(0 0 4px rgba(212,175,55,0.2))" 
                      : "none"
                  }}
                />
              </div>
            </Link>
          </div>

          {/* Right Action Icons & Search */}
          <div className="flex items-center gap-3 sm:gap-4 justify-self-end">
            
            {/* Search Toggle Container */}
            <div className="relative hidden sm:flex items-center justify-end">
              {/* Expandable search field */}
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden flex items-center border rounded-full shadow-xs ${
                  isPremium
                    ? "bg-zinc-900 border-zinc-800 text-white focus-within:bg-zinc-950 focus-within:border-amber-400 focus-within:ring-amber-400/10"
                    : "bg-zinc-50 hover:bg-zinc-100/70 border-zinc-200 focus-within:bg-white focus-within:border-[#1e5f5a] focus-within:ring-[#1e5f5a]/10"
                } focus-within:ring-2 ${
                  searchExpanded
                    ? "w-36 md:w-52 lg:w-64 h-9 px-3.5 opacity-100"
                    : "w-0 h-0 opacity-0 border-transparent bg-transparent"
                }`}
              >
                <svg
                  className="h-4 w-4 text-zinc-400 mr-2 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder={PLACEHOLDERS[placeholderIndex]}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchSubmit}
                  className={`w-full bg-transparent text-xs focus:outline-none placeholder-zinc-400 font-medium transition-all duration-300 ${
                    isPremium ? "text-zinc-100" : "text-zinc-800"
                  }`}
                  ref={searchInputRef}
                />
                <button
                  onClick={() => setSearchExpanded(false)}
                  className="ml-1 text-zinc-400 hover:text-zinc-600 focus:outline-none p-0.5 rounded-full hover:bg-zinc-200/50 transition-colors"
                  type="button"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Collapsed Search Icon Trigger */}
              {!searchExpanded && (
                <button
                  onClick={() => setSearchExpanded(true)}
                  className={`p-1.5 rounded-full transition-all duration-200 ${
                    isPremium 
                      ? "text-zinc-300 hover:text-amber-400 hover:bg-amber-500/10" 
                      : "text-zinc-600 hover:text-[#1e5f5a] hover:bg-[#1e5f5a]/5"
                  }`}
                  type="button"
                  aria-label="Search Catalog"
                >
                  <svg
                    className="w-5 h-5 stroke-[1.75]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              )}
            </div>

            {/* Profile Dropdown Container */}
            {FEATURES.profile && (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className={`p-1.5 rounded-full transition-all duration-200 ${
                  isPremium 
                    ? "text-zinc-300 hover:text-amber-400 hover:bg-amber-500/10" 
                    : "text-zinc-600 hover:text-[#1e5f5a] hover:bg-[#1e5f5a]/5"
                }`}
                aria-label="Account Menu"
              >
                <svg
                  className="w-5 h-5 stroke-[1.75]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </button>

              {/* Profile Submenu */}
              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileOpen(false)}
                  />
                  <div className={`absolute right-0 mt-2 w-48 rounded-xl shadow-xl border ring-1 ring-black/5 py-1 z-50 ${
                    isPremium 
                      ? "bg-zinc-950 border-zinc-800 text-white" 
                      : "bg-white border-zinc-100 text-zinc-900"
                  }`}>
                    <Link
                      href="/account/profile"
                      className={`block px-4 py-2 text-xs ${
                        isPremium 
                          ? "text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400" 
                          : "text-zinc-700 hover:bg-zinc-50 hover:text-[#1e5f5a]"
                      }`}
                      onClick={() => setProfileOpen(false)}
                    >
                      My Profile
                    </Link>
                    <Link
                      href="/account/orders"
                      className={`block px-4 py-2 text-xs ${
                        isPremium 
                          ? "text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400" 
                          : "text-zinc-700 hover:bg-zinc-50 hover:text-[#1e5f5a]"
                      }`}
                      onClick={() => setProfileOpen(false)}
                    >
                      Orders & Tracking
                    </Link>
                    <Link
                      href={wishlistLink}
                      className={`block px-4 py-2 text-xs ${
                        isPremium 
                          ? "text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400" 
                          : "text-zinc-700 hover:bg-zinc-50 hover:text-[#1e5f5a]"
                      }`}
                      onClick={() => setProfileOpen(false)}
                    >
                      Wishlist
                    </Link>
                    <hr className={`my-1 ${isPremium ? "border-zinc-800" : "border-zinc-100"}`} />
                    {isAuthenticated ? (
                      <button
                        className={`w-full text-left block px-4 py-2 text-xs cursor-pointer ${
                          isPremium
                            ? "text-red-400 hover:bg-red-950/20"
                            : "text-red-600 hover:bg-red-50"
                        }`}
                        onClick={() => {
                          logout();
                          setProfileOpen(false);
                        }}
                      >
                        Log Out ({customer?.name?.split(" ")[0] || "Account"})
                      </button>
                    ) : (
                      <Link
                        href="/account/profile"
                        className={`block px-4 py-2 text-xs font-semibold ${
                          isPremium
                            ? "text-amber-400 hover:bg-amber-500/10"
                            : "text-[#1e5f5a] hover:bg-zinc-50"
                        }`}
                        onClick={() => setProfileOpen(false)}
                      >
                        Sign In / Register
                      </Link>
                    )}
                  </div>
                </>
              )}
            </div>
            )}

            {/* Cart Icon with badge count */}
            {FEATURES.cart && (
            <Link
              href={cartLink}
              className={`p-1.5 rounded-full transition-all duration-200 relative group ${
                isPremium 
                  ? "text-zinc-300 hover:text-amber-400 hover:bg-amber-500/10" 
                  : "text-zinc-600 hover:text-[#1e5f5a] hover:bg-[#1e5f5a]/5"
              }`}
              aria-label="Shopping Cart"
            >
              <svg
                className="w-5 h-5 stroke-[1.75]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {cartCount > 0 && (
                <span className={`absolute -top-0.5 -right-0.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-bold leading-none text-white rounded-full group-hover:scale-110 transition-transform ${
                  isPremium ? "bg-amber-500 text-zinc-950 font-extrabold" : "bg-[#1e5f5a]"
                }`}>
                  {cartCount}
                </span>
              )}
            </Link>
            )}
          </div>
        </div>

        {/* Second Row: Desktop Navigation Links Centered Directly Under the Logo */}
        <nav className="hidden lg:flex items-center justify-center space-x-2 xl:space-x-6 pt-1">
          {NAV_LINKS.map((link, index) => {
            const hasDropdown = !!link.dropdown;
            const isHome = link.name === "HOME";

            return (
              <div
                key={index}
                className="relative group "
                onMouseEnter={() => hasDropdown && setActiveDropdown(index)}
                onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`px-3 text-xs font-semibold tracking-wider transition-all duration-200 flex items-center gap-1 ${
                    isPremium
                      ? isHome
                        ? "text-amber-400 border-b-2 border-amber-400"
                        : "text-zinc-300 hover:text-amber-400"
                      : isHome
                        ? "text-[#1e5f5a] border-b-2 border-[#1e5f5a]"
                        : "text-[#4a6b66] hover:text-[#1e5f5a]"
                  }`}
                >
                  <span>{link.name}</span>
                  {hasDropdown && (
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isPremium 
                          ? "text-zinc-400 group-hover:text-amber-400" 
                          : "text-[#4a6b66] group-hover:text-[#1e5f5a]"
                      } ${
                        activeDropdown === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </Link>

                {/* Dropdown Menu (Glassmorphic & Premium Animation) */}
                {hasDropdown && activeDropdown === index && (
                  <div className={`absolute left-0 mt-1.5 w-56 rounded-xl shadow-xl backdrop-blur-md border overflow-hidden transition-all duration-200 origin-top-left transform translate-y-1 z-50 ${
                    isPremium 
                      ? "bg-zinc-950/95 border-amber-500/20 text-white" 
                      : "bg-white/95 border-zinc-100 text-zinc-900"
                  }`}>
                    <div className="py-2 px-1">
                      {link.dropdown.map((subItem, subIdx) => (
                        <Link
                          key={subIdx}
                          href={isPremium ? `/premium${subItem.href}` : subItem.href}
                          className={`block px-4 py-2.5 text-xs font-medium rounded-lg transition-colors duration-150 ${
                            isPremium 
                              ? "text-zinc-300 hover:text-amber-400 hover:bg-amber-500/10" 
                              : "text-zinc-700 hover:text-[#1e5f5a] hover:bg-[#1e5f5a]/5"
                          }`}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </header>

      {/* Mobile Menu Drawer (Slide-over overlay) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          {/* Overlay background */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content panel */}
          <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-xs px-6 py-6 overflow-y-auto shadow-2xl transition-transform duration-300 ${
            isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
          }`}>
            <div className={`flex items-center justify-between border-b pb-4 ${
              isPremium ? "border-zinc-800" : "border-zinc-100"
            }`}>
              <div className="relative w-24 h-10">
                <Image
                  src={isPremium ? "/professtional.png" : "/logo.png"}
                  alt="Colorier Leaves"
                  fill
                  className="object-contain"
                  sizes="96px"
                  style={{
                    filter: isPremium 
                      ? "sepia(1) saturate(6) hue-rotate(5deg) brightness(0.95) contrast(1.1) drop-shadow(0 0 4px rgba(212,175,55,0.2))" 
                      : "none"
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className={`-m-2.5 rounded-md p-2.5 transition-all ${
                  isPremium ? "text-zinc-300 hover:text-amber-400" : "text-zinc-700 hover:text-[#1e5f5a]"
                }`}
              >
                <span className="sr-only">Close menu</span>
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile Search input */}
            <div className="my-4 relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <svg
                  className="h-4 w-4 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchSubmit}
                className={`w-full pl-9 pr-4 py-2 text-xs border rounded-md focus:outline-none focus:ring-1 transition-colors ${
                  isPremium 
                    ? "bg-zinc-900 border-zinc-800 focus:ring-amber-400 focus:border-amber-400 text-zinc-100 placeholder-zinc-500" 
                    : "bg-zinc-50 border-zinc-200 focus:ring-[#1e5f5a] focus:border-[#1e5f5a] text-zinc-800 placeholder-zinc-400"
                }`}
              />
            </div>

            {/* Links and Collapsible Dropdowns */}
            <div className="mt-6 flow-root">
              <div className={`-my-6 divide-y ${isPremium ? "divide-zinc-800" : "divide-zinc-200/50"}`}>
                <div className="space-y-2 py-6">
                  {NAV_LINKS.map((link, index) => {
                    const hasDropdown = !!link.dropdown;
                    const isOpen = activeDropdown === index;

                    return (
                      <div key={index} className="space-y-1">
                        {hasDropdown ? (
                          <div>
                            <button
                              onClick={() =>
                                setActiveDropdown(isOpen ? null : index)
                              }
                              className={`flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-sm font-semibold leading-7 transition-all ${
                                isPremium 
                                  ? "text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400" 
                                  : "text-[#4a6b66] hover:bg-zinc-50 hover:text-[#1e5f5a]"
                              }`}
                            >
                              <span>{link.name}</span>
                              <svg
                                className={`h-5 w-5 flex-none transition-transform duration-200 ${
                                  isPremium 
                                    ? isOpen ? "rotate-180 text-amber-400" : "text-zinc-400"
                                    : isOpen ? "rotate-180 text-[#1e5f5a]" : "text-[#4a6b66]"
                                }`}
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </button>
                            
                            {/* Mobile dropdown lists */}
                            {isOpen && (
                              <div className={`mt-1 space-y-1 pl-6 border-l ml-3 ${
                                isPremium ? "border-zinc-800" : "border-zinc-100"
                              }`}>
                                {link.dropdown.map((subItem, subIdx) => (
                                  <Link
                                    key={subIdx}
                                    href={isPremium ? `/premium${subItem.href}` : subItem.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block rounded-lg py-2 pl-3 pr-4 text-xs font-semibold leading-6 transition-all ${
                                      isPremium 
                                        ? "text-zinc-400 hover:bg-amber-500/10 hover:text-amber-400" 
                                        : "text-zinc-600 hover:bg-zinc-50 hover:text-[#1e5f5a]"
                                    }`}
                                  >
                                    {subItem.name}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <Link
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block rounded-lg px-3 py-2 text-sm font-semibold leading-7 transition-all ${
                              isPremium 
                                ? "text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400" 
                                : "text-[#4a6b66] hover:bg-zinc-50 hover:text-[#1e5f5a]"
                            }`}
                          >
                            {link.name}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
                
                {/* Mobile Drawer Footer Actions */}
                {(FEATURES.profile || FEATURES.cart) && (
                <div className="py-6 space-y-3">
                  {FEATURES.profile && (
                  <Link
                    href="/account/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold leading-7 transition-all ${
                      isPremium 
                        ? "text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400" 
                        : "text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    <svg
                      className="w-5 h-5 text-zinc-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    My Account
                  </Link>
                  )}
                  {FEATURES.cart && (
                  <Link
                    href={cartLink}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold leading-7 transition-all ${
                      isPremium 
                        ? "text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400" 
                        : "text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-zinc-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                      </svg>
                      Shopping Cart
                    </span>
                    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                      isPremium ? "bg-amber-500 text-zinc-950 font-extrabold" : "bg-[#1e5f5a] text-white"
                    }`}>
                      {cartCount} items
                    </span>
                  </Link>
                  )}
                </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
