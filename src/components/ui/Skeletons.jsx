"use client";

export function ProductCardSkeleton({ isPremium = false }) {
  const pulseBg = isPremium ? "bg-zinc-900" : "bg-zinc-200/70";
  const subtleBg = isPremium ? "bg-zinc-900/70" : "bg-zinc-200/50";

  return (
    <div className="h-full flex flex-col gap-2.5 animate-pulse">
      <div className={`w-full aspect-square rounded-xs ${pulseBg}`} />
      <div className="flex-1 flex flex-col gap-2 px-0.5 pt-1">
        <div className={`h-4 w-3/4 rounded ${pulseBg}`} />
        <div className={`h-3 w-full rounded ${subtleBg}`} />
        <div className={`h-3 w-2/3 rounded ${subtleBg}`} />
        <div className={`h-3.5 w-28 rounded mt-auto pt-1 ${subtleBg}`} />
      </div>
      <div className={`w-full h-10 mt-1 rounded-xs ${pulseBg}`} />
    </div>
  );
}

export function GoldLineupCardSkeleton() {
  return (
    <div className="flex flex-col gap-5 flex-shrink-0 w-[290px] sm:w-[360px] lg:w-[400px] animate-pulse">
      <div className="aspect-[3/4] w-full bg-zinc-900 border border-zinc-800/80 rounded-lg" />
      <div className="flex flex-col items-center gap-2 px-2">
        <div className="h-5 w-48 bg-zinc-900 rounded" />
        <div className="h-3.5 w-20 bg-zinc-900/70 rounded" />
      </div>
    </div>
  );
}

export function CarouselSectionSkeleton({ isPremium = false, cards = 5 }) {
  const pulseBg = isPremium ? "bg-zinc-900" : "bg-zinc-200/70";
  const subtleBg = isPremium ? "bg-zinc-900/70" : "bg-zinc-200/50";

  return (
    <section className={`py-12 transition-colors duration-500 ${isPremium ? "bg-zinc-950" : "bg-[#FDFBF7]"}`}>
      <div className="w-full px-6 sm:px-12 lg:px-16">
        <div className={`border-b pb-6 mb-12 ${isPremium ? "border-zinc-800" : "border-zinc-200"}`}>
          <div className={`h-8 w-56 rounded animate-pulse ${pulseBg}`} />
          <div className={`h-3.5 w-80 max-w-full rounded mt-3 animate-pulse ${subtleBg}`} />
        </div>
        <div className="flex gap-4 overflow-hidden pb-6">
          {Array.from({ length: cards }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-[240px] sm:w-[285px] lg:w-[320px]">
              <ProductCardSkeleton isPremium={isPremium} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductDetailSkeleton({ isPremium = false }) {
  const pulseBg = isPremium ? "bg-zinc-900" : "bg-zinc-200/70";
  const subtleBg = isPremium ? "bg-zinc-800/80" : "bg-zinc-300/60";
  const leftCardBg = isPremium
    ? "bg-zinc-950/70 border border-zinc-800"
    : "bg-white shadow-[0_18px_50px_-24px_rgba(24,24,27,0.16)]";
  const rightCardBg = isPremium
    ? "bg-zinc-900/80 border border-zinc-800"
    : "bg-black/10";

  return (
    <div
      className={`min-h-screen py-6 sm:py-10 transition-colors duration-500 ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16 animate-pulse">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 sm:mb-8">
          <div className={`h-3 w-10 rounded ${subtleBg}`} />
          <div className={`h-3 w-12 rounded ${subtleBg}`} />
          <div className={`h-3 w-16 rounded ${subtleBg}`} />
          <div className={`h-3 w-36 rounded ${pulseBg}`} />
        </div>

        {/* Hero Split Two-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-16 items-stretch gap-4">
          {/* Left: Image Stage Card + Floating Top-Left Thumbnails */}
          <div
            className={`lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] flex items-center justify-center p-6 sm:p-10 rounded-3xl ${leftCardBg}`}
          >
            <div className="absolute top-4 left-4 flex flex-row sm:flex-col gap-2 p-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${pulseBg}`} />
              ))}
            </div>
            <div className={`w-3/4 h-[260px] sm:h-[360px] lg:h-[420px] rounded-2xl ${pulseBg}`} />
          </div>

          {/* Right: Editorial Details & Actions Card */}
          <div
            className={`lg:col-span-10 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-5 rounded-3xl ${rightCardBg}`}
          >
            <div className="flex items-center gap-2.5">
              <div className={`h-3 w-24 rounded ${subtleBg}`} />
              <div className={`h-5 w-20 rounded-full ml-auto ${subtleBg}`} />
            </div>

            <div className="space-y-2">
              <div className={`h-9 w-4/5 rounded ${pulseBg}`} />
              <div className={`h-4 w-3/5 rounded ${subtleBg}`} />
            </div>

            <div className="flex items-baseline gap-3">
              <div className={`h-8 w-28 rounded ${pulseBg}`} />
              <div className={`h-5 w-20 rounded ${subtleBg}`} />
            </div>

            <div className="space-y-2">
              <div className={`h-3.5 w-full rounded ${subtleBg}`} />
              <div className={`h-3.5 w-5/6 rounded ${subtleBg}`} />
              <div className={`h-3.5 w-2/3 rounded ${subtleBg}`} />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <div className={`h-11 w-32 rounded-full ${pulseBg}`} />
              <div className={`h-11 flex-1 min-w-[160px] rounded-full ${pulseBg}`} />
            </div>
          </div>
        </div>

        {/* Centered Tabs + 2-Column Spotlight */}
        <div className="mt-14 sm:mt-20 flex flex-wrap justify-center gap-6 sm:gap-10 pb-8 sm:pb-12">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`h-4 w-24 rounded ${subtleBg}`} />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className={`w-[220px] h-[280px] rounded-2xl ${pulseBg}`} />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className={`h-5 w-28 rounded ${pulseBg}`} />
            <div className={`h-3.5 w-48 rounded ${subtleBg}`} />
            <div className={`h-4 w-full rounded ${subtleBg}`} />
            <div className={`h-4 w-5/6 rounded ${subtleBg}`} />
            <div className={`h-4 w-2/3 rounded ${subtleBg}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AccountPageSkeleton({ isPremium = false }) {
  const pulseBg = isPremium ? "bg-zinc-900" : "bg-zinc-200/70";
  const subtleBg = isPremium ? "bg-zinc-900/70" : "bg-zinc-200/50";

  return (
    <div
      className={`min-h-screen py-16 sm:py-24 transition-colors duration-500 ${
        isPremium ? "bg-zinc-950" : "bg-[#FDFBF7]"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 animate-pulse space-y-8">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className={`h-8 w-52 rounded ${pulseBg}`} />
            <div className={`h-3.5 w-40 rounded ${subtleBg}`} />
          </div>
          <div className={`h-9 w-24 rounded-xs ${pulseBg}`} />
        </div>
        <div className={`h-10 w-72 rounded ${subtleBg}`} />
        <div className={`h-64 w-full rounded-sm ${pulseBg}`} />
      </div>
    </div>
  );
}

export function AccountOrdersSkeleton({ isPremium = false }) {
  const pulseBg = isPremium ? "bg-zinc-900" : "bg-zinc-200/70";
  const subtleBg = isPremium ? "bg-zinc-900/70" : "bg-zinc-200/50";

  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className={`border rounded-sm p-5 space-y-3 ${
            isPremium ? "border-zinc-800 bg-zinc-900/40" : "border-zinc-200 bg-white"
          }`}
        >
          <div className="flex justify-between items-center pb-3 border-b border-zinc-800/15 dark:border-zinc-800">
            <div className={`h-4 w-36 rounded ${pulseBg}`} />
            <div className="flex gap-3">
              <div className={`h-5 w-20 rounded-xs ${subtleBg}`} />
              <div className={`h-5 w-16 rounded ${pulseBg}`} />
            </div>
          </div>
          <div className={`h-3.5 w-2/3 rounded ${subtleBg}`} />
          <div className={`h-3.5 w-1/2 rounded ${subtleBg}`} />
        </div>
      ))}
    </div>
  );
}
