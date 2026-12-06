"use client";

import { useLayout } from "@/context/LayoutContext";

const REPEATS = [0, 1, 2, 3];

export default function TaglineMarquee() {
  const { isPremium } = useLayout();

  const renderGroup = (hidden = false) => (
    <div
      className="flex shrink-0 items-center whitespace-nowrap"
      aria-hidden={hidden || undefined}
    >
      {REPEATS.map((idx) => (
        <span
          key={idx}
          className="inline-block pr-8 sm:pr-12 text-[#E6BE8A] text-[40px] sm:text-5xl lg:text-[100px] font-bold uppercase tracking-[0.1em] leading-none"
        >
          Radiance from Within&nbsp;
        </span>
      ))}
    </div>
  );

  return (
    <section
      className={`w-full overflow-hidden py-[30px] md:py-[20px] border-t transition-colors duration-500 select-none ${
        isPremium
          ? "bg-zinc-950 text-amber-400 border-zinc-800/80"
          : "bg-[#FDFBF7] text-zinc-900 border-zinc-200"
      }`}
      aria-label="Beauty Inside Out"
    >
      <div className="textMarquee textMarquee-track">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </section>
  );
}
