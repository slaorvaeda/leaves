"use client";

import { useLayout } from "@/context/LayoutContext";

export default function PremiumButton() {
  const { isPremium, togglePremium } = useLayout();

  return (
    <div className="fixed bottom-6 right-6 z-[999] select-none">
      {/* Main Floating Button (Anchored bottom-right, responsive sizing, expands leftward on hover/active state) */}
      <button
        onClick={togglePremium}
        className={`flex items-center justify-end rounded-full shadow-2xl transition-all duration-300 ease-in-out border border-white/90 bg-black text-white hover:bg-zinc-900 group overflow-hidden cursor-pointer active:scale-95
          w-12 hover:w-32 pr-1 hover:pl-4 hover:pr-1.5 sm:w-14 sm:hover:w-36 sm:pr-1.5 sm:hover:pl-6 sm:hover:pr-2
          h-12 sm:h-14
        `}
      >
        {/* Animated text label on the left */}
        <span 
          className={`font-sans font-semibold text-xs sm:text-sm tracking-wide select-none text-white transition-all duration-300 ease-in-out whitespace-nowrap
            opacity-0 group-hover:opacity-100 mr-2.5 sm:mr-3.5
            ${isPremium ? "group-hover:text-white" : "group-hover:text-amber-400"}
          `}
        >
          {isPremium ? "Herbs" : "Premium"}
        </span>

        {/* White circular badge containing crown/leaf on the right */}
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-md">
          {isPremium ? (
            <svg 
              className="text-black fill-current transition-colors duration-300 w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 group-hover:text-emerald-500" 
              viewBox="0 0 24 24"
            >
              <path d="M17 8C8 10 7 21 7 21C7 21 18 20 20 11C21 6.5 19 4 19 4C19 4 18 6.5 17 8Z" />
            </svg>
          ) : (
            <svg 
              className="text-black fill-current transition-colors duration-300 w-4 h-4 sm:w-5 sm:h-5 group-hover:text-amber-500" 
              viewBox="0 0 24 24"
            >
              <path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5ZM5 18H19V20H5V18Z" />
            </svg>
          )}
        </div>
      </button>

      {styleTag}
    </div>
  );
}

// Styled animations for popover and imported font
const styleTag = (
  <style dangerouslySetInnerHTML={{ __html: `
    @import url('https://fonts.googleapis.com/css2?family=Ballet:opsz@16..72&display=swap');
  `}} />
);
