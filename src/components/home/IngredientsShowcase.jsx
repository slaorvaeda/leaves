"use client";

import Image from "next/image";
import Link from "next/link";

const INGREDIENTS = [
  {
    name: "Aloe vera",
    benefit: "Light, refreshing hydration.",
    image: "/prod_gel.png",
  },
  {
    name: "Green tea & hydrosols",
    benefit: "Botanical care for everyday balance.",
    image: "/cat_skin.png",
  },
  {
    name: "Jojoba & plant oils",
    benefit: "A soft, nourished skin feel.",
    image: "/cat_oils.png",
  },
];

/**
 * 3-card botanical ingredient showcase section (`A closer look at what's inside.`).
 */
export default function IngredientsShowcase({ isPremium = false }) {
  return (
    <section
      id="ingredients"
      className={`w-full py-14 sm:py-16 border-y transition-colors duration-500 ${
        isPremium
          ? "bg-zinc-900/40 border-zinc-800 text-white"
          : "bg-white border-zinc-200/70 text-zinc-900"
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10" data-aos="fade-up">
          <div>
            <span
              className={`block text-[10px] font-bold tracking-[0.22em] uppercase mb-2 ${
                isPremium ? "text-amber-400" : "text-orange-600"
              }`}
            >
              Ingredients
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.06]">
              A closer look
              <br />
              <span className={`font-serif font-normal text-4xl sm:text-5xl ${isPremium ? "text-amber-400" : "text-orange-600"}`}>
                at what&apos;s inside.
              </span>
            </h2>
          </div>

          <div className="sm:text-right">
            <p className={`text-xs mb-3 ${isPremium ? "text-zinc-400" : "text-zinc-600"}`}>
              Thoughtfully chosen ingredients.
              <br />
              A little nature in your daily routine.
            </p>
            <Link
              href={isPremium ? "/premium/shop" : "/shop"}
              className={`inline-flex items-center gap-3 text-xs font-semibold pl-5 pr-2 py-2 rounded-full transition-all ${
                isPremium
                  ? "bg-amber-400 hover:bg-amber-500 text-zinc-950"
                  : "bg-zinc-900 hover:bg-orange-600 text-white"
              }`}
            >
              <span>Explore treatments</span>
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  isPremium ? "bg-zinc-950 text-amber-400" : "bg-white text-zinc-900"
                }`}
              >
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5" data-aos="fade-up" data-aos-delay="100">
          {INGREDIENTS.map((item) => (
            <article
              key={item.name}
              className={`rounded-3xl p-5 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1 ${
                isPremium
                  ? "bg-zinc-900 border-zinc-800"
                  : "bg-[#FDFBF7] border-zinc-200/80 shadow-xs"
              }`}
            >
              <div>
                <h3 className="text-base font-semibold tracking-tight">{item.name}</h3>
                <p className={`text-xs mt-0.5 ${isPremium ? "text-zinc-400" : "text-zinc-500"}`}>
                  {item.benefit}
                </p>
              </div>
              <div
                className={`relative mt-5 h-52 rounded-2xl overflow-hidden border border-dashed ${
                  isPremium ? "bg-zinc-950 border-zinc-800" : "bg-[#f4f4f4] border-zinc-300"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
