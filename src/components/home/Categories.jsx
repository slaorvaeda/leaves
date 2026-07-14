"use client";

import Link from "next/link";
import Image from "next/image";

const CATEGORIES = [
  {
    name: "Skin Care",
    count: "24 Products",
    src: "/cat_skin.png",
    href: "/shop?category=Skin Care",
    badge: "Botanicals",
    delay: "0"
  },
  {
    name: "Body Care",
    count: "18 Products",
    src: "/cat_body.png",
    href: "/shop?category=Body Care",
    badge: "Hydration",
    delay: "100"
  },
  {
    name: "Manicure & Pedicure",
    count: "12 Products",
    src: "/cat_nail.png",
    href: "/shop?category=Manicure & Pedicure",
    badge: "Nail Care",
    delay: "200"
  },
  {
    name: "Hair Care",
    count: "16 Products",
    src: "/cat_hair.png",
    href: "/shop?category=Hair Care",
    badge: "Nourish",
    delay: "300"
  },
  {
    name: "Essential Oils",
    count: "10 Products",
    src: "/cat_oils.png",
    href: "/shop?category=Essential Oils",
    badge: "Aroma",
    delay: "400"
  },
];

export default function Categories({ isPremium }) {
  // Dedicated to Normal Care Theme
  return (
    <section className="py-24 bg-[#FDFBF7] transition-colors duration-500 relative overflow-hidden">
      
      {/* Background Subtle Accent Shape */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3.5 mb-16" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Botanical Collections
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900">
            Explore by Category
          </h2>
          <div className="w-16 h-0.5 bg-orange-600 mx-auto rounded-full mt-1" />
          <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
            Discover customized care solutions tailored specifically to help restore, hydrate, and enhance your body's natural youthfulness.
          </p>
        </div>

        {/* Gallery Cards Grid (Luxury Asymmetric/Offset Styling) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12 pb-12">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className={`transition-transform duration-500 ${
                idx % 2 === 1 ? "lg:translate-y-6" : ""
              }`}
              data-aos="fade-up"
              data-aos-delay={cat.delay}
            >
              <Link
                href={cat.href}
                className="group relative block rounded-2xl overflow-hidden bg-zinc-100 shadow-md h-[380px] sm:h-[430px] lg:h-[460px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2"
              >
                {/* Category Background Image */}
                <Image
                  src={cat.src}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />

                {/* Gradient Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent transition-opacity duration-300 group-hover:opacity-85" />

                {/* Card Contents */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest bg-orange-600/90 text-white px-3 py-1 rounded-full w-max mb-3.5 shadow-sm">
                    {cat.badge}
                  </span>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300/80">
                    {cat.count}
                  </span>
                  
                  <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white tracking-tight leading-tight">
                    {cat.name}
                  </h3>

                  {/* Explore link border transition */}
                  <div className="mt-4 pt-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-400 group-hover:text-white transition-colors">
                    <span>Browse Range</span>
                    <svg 
                      className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover:translate-x-1.5" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor" 
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
