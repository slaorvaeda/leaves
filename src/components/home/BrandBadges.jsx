"use client";

import Image from "next/image";

const BADGES = [
  {
    name: "Cruelty Free",
    src: "/badge_cruelty.png",
  },
  {
    name: "Eco Friendly",
    src: "/badge_organic.png",
  },
  {
    name: "Chemicals Free",
    src: "/badge_chemical.png",
  },
  {
    name: "Hand Made",
    src: "/badge_handmade.png",
  },
  {
    name: "Vegan",
    src: "/badge_vegan.png",
  },
  {
    name: "Paraben Free",
    src: "/badge_paraben.png",
  },
  {
    name: "Gluten Free",
    src: "/badge_gluten.png",
  },
  {
    name: "Dermatologist Tested",
    src: "/badge_derm.png",
  },
];

export default function BrandBadges({ isPremium }) {
  return (
    <section className={`transition-colors duration-500 relative overflow-hidden ${
      isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
    }`}>
      <div className="w-full px-6 sm:px-12 lg:px-16 flex justify-center">
        
        {/* Horizontal Single Row Scrollbar-None Container */}
        <div className="flex items-center justify-between md:justify-around gap-6 sm:gap-8 overflow-x-auto scrollbar-none w-full py-2" data-aos="fade-up">
          {BADGES.map((badge, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 relative w-40 h-40 sm:w-24 sm:h-24 lg:w-38 lg:h-38 rounded-full overflow-hidden transition-all duration-500 hover:-translate-y-1.5 cursor-pointer p-0.5 border"
              style={{
                borderColor: isPremium ? "rgba(251, 191, 36, 0.2)" : "rgba(13, 148, 136, 0.2)",
                boxShadow: isPremium ? "0 4px 15px rgba(251,191,36,0.08)" : "0 4px 15px rgba(13, 148, 136, 0.05)",
                backgroundColor: isPremium ? "#09090b" : "#ffffff",
              }}
            >
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={badge.src}
                  alt={badge.name}
                  fill
                  sizes="120px"
                  className={`object-cover transition-transform duration-500 hover:scale-105 ${
                    isPremium 
                      ? "sepia-[0.8] saturate-[1.8] hue-rotate-[15deg] brightness-[0.85]" 
                      : ""
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Hide scrollbar styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
