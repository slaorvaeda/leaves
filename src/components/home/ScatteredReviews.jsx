"use client";

const TOP_REVIEWS = [
  {
    quote: "“My skin finally feels balanced — hydrated, calm, and comfortable.”",
    author: "Ananya R.",
    role: "Verified customer",
    accent: true,
    offset: "",
  },
  {
    quote: "“Simple, effective skincare that fits perfectly into my everyday routine.”",
    author: "Meera S.",
    role: "Salon specialist",
    accent: false,
    offset: "sm:-mt-5",
  },
];

const SIDE_REVIEWS = {
  left: {
    quote: "“The texture is light, absorbs quickly, and leaves my skin soft all day.”",
    author: "Priya K.",
    role: "Verified customer",
  },
  right: {
    quote: "“After a few weeks, my skin looks healthier, brighter, and more even.”",
    author: "Ritika M.",
    role: "Verified customer",
  },
};

const BOTTOM_REVIEWS = [
  {
    quote: "“My skin feels calmer, softer and much more balanced after just a few uses.”",
    author: "Kavya D.",
    role: "Verified customer",
    softSurface: true,
  },
  {
    quote: "“I love how gentle it feels. My skin looks fresher and much less irritated now.”",
    author: "Sneha P.",
    role: "Verified customer",
    softSurface: false,
  },
];

/**
 * Editorial staggered review cards flanking a bold centered `REVIEWS` typographic showcase.
 */
export default function ScatteredReviews({ isPremium = false }) {
  return (
    <section
      className={`w-full py-16 sm:py-20 border-t transition-colors duration-500 ${
        isPremium ? "bg-zinc-950 border-zinc-900 text-white" : "bg-[#FDFBF7] border-zinc-200/70 text-zinc-900"
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16">
        {/* Top Row */}
        <div className="flex flex-wrap justify-end gap-4 mb-6" data-aos="fade-up">
          {TOP_REVIEWS.map((item) => (
            <div
              key={item.author}
              className={`w-52 h-36 rounded-3xl p-4 flex flex-col justify-between shadow-sm ${item.offset} ${
                item.accent
                  ? isPremium
                    ? "bg-amber-400 text-zinc-950"
                    : "bg-orange-600 text-white"
                  : isPremium
                    ? "bg-zinc-900 border border-zinc-800 text-white"
                    : "bg-zinc-950 text-white"
              }`}
            >
              <p className="text-[11px] leading-snug opacity-95">{item.quote}</p>
              <div>
                <span className="block text-xs font-semibold">{item.author}</span>
                <span className="block text-[10px] opacity-75">{item.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Center Display Word with Flanking Cards */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 my-4" data-aos="fade-up" data-aos-delay="100">
          <div
            className={`w-52 h-36 rounded-3xl p-4 flex flex-col justify-between shadow-xs border ${
              isPremium
                ? "bg-amber-400/15 border-amber-400/30 text-white"
                : "bg-[#EFEFD8]/55 border-[#E6BE8A]/60 text-zinc-900"
            }`}
          >
            <p className="text-[11px] leading-snug">{SIDE_REVIEWS.left.quote}</p>
            <div>
              <span className="block text-xs font-semibold">{SIDE_REVIEWS.left.author}</span>
              <span className={`block text-[10px] font-medium ${isPremium ? "text-amber-300" : "text-orange-600"}`}>
                {SIDE_REVIEWS.left.role}
              </span>
            </div>
          </div>

          <h2
            className={`font-serif text-6xl sm:text-8xl tracking-[0.06em] font-normal leading-none select-none ${
              isPremium ? "text-white" : "text-zinc-900"
            }`}
          >
            REVIEWS
          </h2>

          <div
            className={`w-52 h-36 rounded-3xl p-4 flex flex-col justify-between shadow-xs border ${
              isPremium
                ? "bg-zinc-900 border-zinc-800 text-white"
                : "bg-white border-zinc-200/80 text-zinc-900"
            }`}
          >
            <p className="text-[11px] leading-snug">{SIDE_REVIEWS.right.quote}</p>
            <div>
              <span className="block text-xs font-semibold">{SIDE_REVIEWS.right.author}</span>
              <span className="block text-[10px] text-zinc-500">{SIDE_REVIEWS.right.role}</span>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-wrap justify-start gap-4 mt-6" data-aos="fade-up" data-aos-delay="150">
          {BOTTOM_REVIEWS.map((item) => (
            <div
              key={item.author}
              className={`w-52 h-36 rounded-3xl p-4 flex flex-col justify-between border ${
                item.softSurface
                  ? isPremium
                    ? "bg-zinc-900/70 border-zinc-800 text-white"
                    : "bg-[#f4f4f4] border-zinc-200/80 text-zinc-900"
                  : isPremium
                    ? "bg-zinc-900 border-zinc-800 text-white"
                    : "bg-white border-zinc-200/80 text-zinc-900 shadow-xs"
              }`}
            >
              <p className="text-[11px] leading-snug">{item.quote}</p>
              <div>
                <span className="block text-xs font-semibold">{item.author}</span>
                <span className="block text-[10px] text-zinc-500">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
