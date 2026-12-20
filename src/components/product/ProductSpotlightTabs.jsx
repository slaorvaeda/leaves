"use client";

import Image from "next/image";

const TABS = [
  { id: "about", label: "ABOUT" },
  { id: "ingredients", label: "INGREDIENTS" },
  { id: "reviews", label: "REVIEWS" },
  { id: "directions", label: "DIRECTIONS FOR USE" },
];

const FALLBACK_CALLOUTS = [
  "BOTANICAL EXTRACTS",
  "SKIN BARRIER CARE",
  "DERMATOLOGIST TESTED",
];

function extractIngredientsList(ingredientsText) {
  if (!ingredientsText || typeof ingredientsText !== "string") return [];
  return ingredientsText
    .split(/[,;\n•|]+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 1 && item.length <= 42);
}

function getCallouts(product) {
  const fromMeta = Array.isArray(product?.metadata?.highlights)
    ? product.metadata.highlights.filter(Boolean)
    : [];
  if (fromMeta.length >= 3) return fromMeta.slice(0, 3);

  const fromIngredients = extractIngredientsList(product?.ingredients);
  const fromMarks = Array.isArray(product?.marks)
    ? product.marks.map((m) => m?.name).filter(Boolean)
    : [];

  const combined = [...fromMeta, ...fromIngredients, ...fromMarks, ...FALLBACK_CALLOUTS]
    .map((s) => String(s).trim().toUpperCase())
    .filter((s, idx, arr) => s && arr.indexOf(s) === idx);

  return combined.slice(0, 3);
}

function parseDirectionsSteps(directionsText) {
  if (!directionsText || typeof directionsText !== "string") return [];
  return directionsText
    .split(/(?:\r?\n|(?<=\.)\s+)/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Centered tabbed editorial section (`ABOUT`, `INGREDIENTS`, `REVIEWS`, `DIRECTIONS FOR USE`)
 * with an annotated product callout diagram on the left and structured copy on the right.
 */
export default function ProductSpotlightTabs({
  product,
  displayImage,
  activeTab,
  onTabChange,
  isPremium = false,
}) {
  const callouts = getCallouts(product);
  const ingredientItems = extractIngredientsList(product?.ingredients);
  const directionSteps = parseDirectionsSteps(product?.directions);
  const ratingValue = Number(product?.rating || 4.8);
  const dividerClass = isPremium ? "border-zinc-800" : "border-zinc-200";
  const labelTextClass = isPremium ? "text-zinc-200" : "text-zinc-900";
  const mutedTextClass = isPremium ? "text-zinc-400" : "text-zinc-600";

  return (
    <section className="mt-14 sm:mt-20">
      {/* Centered Horizontal Tab Switcher */}
      <div
        role="tablist"
        aria-label="Product details tabs"
        className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pb-8 sm:pb-12"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`text-xs sm:text-sm tracking-[0.14em] uppercase transition-all pb-1.5 cursor-pointer border-b-2 ${
                isActive
                  ? isPremium
                    ? "text-amber-400 font-bold border-amber-400"
                    : "text-[#1e5f5a] font-bold border-[#1e5f5a]"
                  : isPremium
                    ? "text-zinc-500 font-medium border-transparent hover:text-zinc-300"
                    : "text-zinc-400 font-medium border-transparent hover:text-zinc-800"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 2-Column Editorial Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Annotated Product Diagram with Curved Callout Arrows */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[440px] min-h-[300px] sm:min-h-[360px] flex items-center justify-center py-4">
            {/* Desktop / Tablet Side Callout Labels + Curved SVG Arrows */}
            <div className="hidden sm:flex flex-col items-end text-right w-[130px] pr-2 -mt-20 z-10">
              <span className={`text-[10px] font-bold uppercase tracking-wider leading-snug ${labelTextClass}`}>
                {callouts[0]}
              </span>
              <svg
                className={`w-14 h-9 mt-1 ${isPremium ? "text-amber-400/75" : "text-[#1e5f5a]/75"}`}
                viewBox="0 0 64 40"
                fill="none"
              >
                <path
                  d="M6 12C22 4 42 8 56 24"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M50 24L57 25L55 18"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Center Product Image */}
            <div className="relative w-[170px] sm:w-[190px] h-[250px] sm:h-[300px] flex-shrink-0">
              <Image
                src={displayImage}
                alt={product.name}
                fill
                className="object-contain"
                sizes="220px"
              />
            </div>

            {/* Right Mid Callout Label + Curved Arrow */}
            <div className="hidden sm:flex flex-col items-start text-left w-[130px] pl-2 mt-10 z-10">
              <svg
                className={`w-14 h-9 mb-1 ${isPremium ? "text-amber-400/75" : "text-[#1e5f5a]/75"}`}
                viewBox="0 0 64 40"
                fill="none"
              >
                <path
                  d="M52 28C44 10 24 6 8 18"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M14 19L7 19L9 12"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={`text-[10px] font-bold uppercase tracking-wider leading-snug ${labelTextClass}`}>
                {callouts[2]}
              </span>
            </div>

            {/* Bottom-Left Floating Callout Label + Curved Arrow */}
            <div className="hidden sm:flex flex-col items-end text-right w-[135px] absolute left-0 bottom-8 z-10">
              <span className={`text-[10px] font-bold uppercase tracking-wider leading-snug ${labelTextClass}`}>
                {callouts[1]}
              </span>
              <svg
                className={`w-14 h-8 mt-1 ${isPremium ? "text-amber-400/75" : "text-[#1e5f5a]/75"}`}
                viewBox="0 0 64 36"
                fill="none"
              >
                <path
                  d="M8 22C24 30 42 26 56 12"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M50 11L57 11L55 18"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Mobile Compact Highlight Pills */}
          <div className="flex sm:hidden flex-wrap justify-center gap-2 mt-2">
            {callouts.map((item) => (
              <span
                key={item}
                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                  isPremium
                    ? "border-zinc-700 bg-zinc-900 text-amber-400"
                    : "border-[#1e5f5a]/25 bg-[#1e5f5a]/5 text-[#1e5f5a]"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Structured Editorial Tab Content */}
        <div className="lg:col-span-7">
          {activeTab === "about" && (
            <div className="space-y-4">
              <h2 className={`text-lg sm:text-xl font-bold uppercase tracking-wide ${labelTextClass}`}>
                ABOUT
              </h2>
              <p
                className={`text-xs font-bold uppercase tracking-[0.1em] pb-4 border-b ${dividerClass} ${
                  isPremium ? "text-amber-400" : "text-[#1e5f5a]"
                }`}
              >
                {product.name} • {product.category}
              </p>

              <div className={`py-2 pb-4 border-b ${dividerClass} space-y-1.5`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${labelTextClass}`}>
                  WHAT IT IS:
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedTextClass}`}>
                  {product.desc || product.description || "Carefully crafted botanical beauty & salon treatment formula."}
                </p>
              </div>

              <div className={`py-2 pb-4 border-b ${dividerClass} space-y-1.5`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${labelTextClass}`}>
                  WHAT&apos;S SPECIAL:
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedTextClass}`}>
                  {product.details ||
                    product.desc ||
                    product.description ||
                    "Developed with pure botanical extracts to nourish, hydrate, and elevate your daily skincare and salon care routine without harsh residues."}
                </p>
              </div>

              <p className="text-[11px] leading-relaxed text-zinc-400 pt-1">
                {product.sku ? `SKU: ${product.sku} • ` : ""}
                Cruelty-free, paraben-free botanical formulation crafted by Colorier Leaves.
              </p>
            </div>
          )}

          {activeTab === "ingredients" && (
            <div className="space-y-4">
              <h2 className={`text-lg sm:text-xl font-bold uppercase tracking-wide ${labelTextClass}`}>
                INGREDIENTS
              </h2>
              <p
                className={`text-xs font-bold uppercase tracking-[0.1em] pb-4 border-b ${dividerClass} ${
                  isPremium ? "text-amber-400" : "text-[#1e5f5a]"
                }`}
              >
                {product.name} • KEY FORMULATION
              </p>

              {ingredientItems.length > 0 && (
                <div className="flex flex-wrap gap-2 pb-2">
                  {ingredientItems.map((ing) => (
                    <span
                      key={ing}
                      className={`text-xs font-medium px-3 py-1 rounded-full border ${
                        isPremium
                          ? "border-zinc-700 bg-zinc-900 text-zinc-200"
                          : "border-[#1e5f5a]/25 bg-[#1e5f5a]/5 text-[#1e5f5a]"
                      }`}
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              )}

              <div className={`py-2 pb-4 border-b ${dividerClass} space-y-1.5`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${labelTextClass}`}>
                  FULL INGREDIENT PROFILE:
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedTextClass}`}>
                  {product.ingredients ||
                    "Enriched with purified botanical hydrosols, nourishing plant actives, and skin-conditioning humectants."}
                </p>
              </div>

              <p className="text-[11px] leading-relaxed text-zinc-400">
                100% skin-safe formulas sourced from certified botanical and cosmetic labs.
              </p>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              <h2 className={`text-lg sm:text-xl font-bold uppercase tracking-wide ${labelTextClass}`}>
                CUSTOMER REVIEWS
              </h2>
              <div className={`flex flex-wrap items-center gap-4 pb-4 border-b ${dividerClass}`}>
                <span className={`text-3xl font-bold ${isPremium ? "text-amber-400" : "text-[#1e5f5a]"}`}>
                  {ratingValue.toFixed(1)}
                </span>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 fill-current ${
                          i < Math.floor(ratingValue)
                            ? isPremium
                              ? "text-amber-400"
                              : "text-zinc-900"
                            : isPremium
                              ? "text-zinc-700"
                              : "text-zinc-200"
                        }`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className={`text-xs mt-1 ${mutedTextClass}`}>
                    Based on {product.reviews || "120"} verified customer ratings
                  </p>
                </div>
              </div>

              <div className={`py-2 pb-4 border-b ${dividerClass} space-y-2`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${labelTextClass}`}>
                  WHY CUSTOMERS LOVE IT:
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedTextClass}`}>
                  Praised across home users and salon professionals for consistent results, gentle botanical care, and comfortable everyday finish.
                </p>
              </div>
            </div>
          )}

          {activeTab === "directions" && (
            <div className="space-y-4">
              <h2 className={`text-lg sm:text-xl font-bold uppercase tracking-wide ${labelTextClass}`}>
                DIRECTIONS FOR USE
              </h2>
              <p
                className={`text-xs font-bold uppercase tracking-[0.1em] pb-4 border-b ${dividerClass} ${
                  isPremium ? "text-amber-400" : "text-[#1e5f5a]"
                }`}
              >
                {product.name} • APPLICATION GUIDE
              </p>

              {directionSteps.length > 0 ? (
                <ol className="space-y-3 pb-2">
                  {directionSteps.map((step, idx) => (
                    <li key={idx} className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${mutedTextClass}`}>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 ${
                          isPremium
                            ? "bg-amber-400/15 text-amber-400"
                            : "bg-[#1e5f5a]/10 text-[#1e5f5a]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className={`list-disc pl-5 space-y-2 text-xs sm:text-sm leading-relaxed ${mutedTextClass}`}>
                  <li>Cleanse the target area gently and pat dry before application.</li>
                  <li>Apply an even amount and massage softly in upward circular motions until absorbed.</li>
                  <li>Use consistently morning and evening, or as directed during salon treatments.</li>
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
