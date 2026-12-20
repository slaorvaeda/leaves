"use client";

import Link from "next/link";

/**
 * Breadcrumb trail for the product detail page.
 */
export default function ProductBreadcrumb({ category, productName, isPremium = false }) {
  const basePath = isPremium ? "/premium" : "";

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs tracking-wide text-zinc-500 mb-6 sm:mb-8 select-none"
    >
      <Link
        href={basePath || "/"}
        className={`transition-colors ${isPremium ? "hover:text-amber-400" : "hover:text-[#1e5f5a]"}`}
      >
        Home
      </Link>
      <span className="text-zinc-400">/</span>
      <Link
        href={`${basePath}/shop`}
        className={`transition-colors ${isPremium ? "hover:text-amber-400" : "hover:text-[#1e5f5a]"}`}
      >
        Catalog
      </Link>
      {category && (
        <>
          <span className="text-zinc-400">/</span>
          <Link
            href={`${basePath}/shop?category=${encodeURIComponent(category)}`}
            className={`transition-colors ${isPremium ? "hover:text-amber-400" : "hover:text-[#1e5f5a]"}`}
          >
            {category}
          </Link>
        </>
      )}
      <span className="text-zinc-400">/</span>
      <span className={`font-medium truncate max-w-[240px] sm:max-w-md ${isPremium ? "text-amber-400" : "text-zinc-900"}`}>
        {productName}
      </span>
    </nav>
  );
}
