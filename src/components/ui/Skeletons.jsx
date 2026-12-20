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
  const subtleBg = isPremium ? "bg-zinc-900/70" : "bg-zinc-200/50";
  const cardBg = isPremium ? "bg-zinc-900/50 border-zinc-800" : "bg-white border-zinc-200/80";

  return (
    <div
      className={`min-h-screen py-6 sm:py-10 transition-colors duration-500 ${
        isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 animate-pulse">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 sm:mb-8">
          <div className={`h-3 w-10 rounded ${subtleBg}`} />
          <div className={`h-3 w-14 rounded ${subtleBg}`} />
          <div className={`h-3 w-36 rounded ${pulseBg}`} />
        </div>

        {/* Hero Split Card */}
        <div className={`rounded-3xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 ${cardBg}`}>
          <div className={`lg:col-span-6 min-h-[360px] sm:min-h-[480px] ${pulseBg}`} />
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-5">
            <div className={`h-3.5 w-36 rounded ${subtleBg}`} />
            <div className={`h-9 w-3/4 rounded ${pulseBg}`} />
            <div className={`h-4 w-1/2 rounded ${subtleBg}`} />
            <div className={`h-8 w-28 rounded ${pulseBg}`} />
            <div className="space-y-2">
              <div className={`h-3.5 w-full rounded ${subtleBg}`} />
              <div className={`h-3.5 w-5/6 rounded ${subtleBg}`} />
            </div>
            <div className="flex gap-3 pt-2">
              <div className={`h-11 w-28 rounded-full ${pulseBg}`} />
              <div className={`h-11 flex-1 rounded-full ${pulseBg}`} />
            </div>
          </div>
        </div>

        {/* Centered Tabs + 2-Column Spotlight */}
        <div className="mt-16 flex justify-center gap-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`h-4 w-24 rounded ${subtleBg}`} />
          ))}
        </div>
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className={`lg:col-span-5 h-[280px] rounded-2xl ${subtleBg}`} />
          <div className="lg:col-span-7 space-y-4">
            <div className={`h-5 w-28 rounded ${pulseBg}`} />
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
