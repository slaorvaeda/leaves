import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PRODUCTS as FALLBACK_PRODUCTS } from "@/data/products";

export const SITE_URL = "https://www.leavesherbal.com";
export const SITE_NAME = "Leaves Herbal";
export const STORE_ID = "leaves-store-uuid-1111-2222";

const CACHE_FILE = path.join(os.tmpdir(), "leaves-seo-catalog-v1.json");
const CACHE_TTL_MS = 5 * 60 * 1000;

let buildProductsPromise = null;

function readDiskCache() {
  try {
    const raw = fs.readFileSync(CACHE_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Array.isArray(parsed.data) &&
      parsed.data.length > 0 &&
      Date.now() - Number(parsed.ts || 0) < CACHE_TTL_MS
    ) {
      return parsed.data;
    }
  } catch {
    // Ignore missing or stale cache
  }
  return null;
}

function writeDiskCache(data) {
  try {
    if (Array.isArray(data) && data.length > 0) {
      fs.writeFileSync(CACHE_FILE, JSON.stringify({ ts: Date.now(), data }), "utf8");
    }
  } catch {
    // Ignore disk write failures
  }
}

/**
 * Fetches active catalog products once across all build workers for static params,
 * per-product SEO metadata, and sitemap generation.
 */
export async function getBuildCatalogProducts() {
  if (buildProductsPromise) return buildProductsPromise;

  buildProductsPromise = (async () => {
    const diskCached = readDiskCache();
    if (diskCached) return diskCached;

    const apiBase = (process.env.NEXT_PUBLIC_API_URL || "https://api.clickkarte.com/api").replace(/\/+$/, "");
    const urls = [
      `${apiBase}/products?storeId=${STORE_ID}`,
      `https://api.clickkarte.com/api/products?storeId=${STORE_ID}`,
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          const body = await res.json();
          if (body?.success && Array.isArray(body.data) && body.data.length > 0) {
            writeDiskCache(body.data);
            return body.data;
          }
        }
      } catch {
        // Try next URL or fall back to bundled products
      }
    }

    return FALLBACK_PRODUCTS;
  })();

  return buildProductsPromise;
}

export async function getBuildProductById(id) {
  const list = await getBuildCatalogProducts();
  const match = list.find((p) => String(p.id) === String(id));
  if (match) return match;

  // Fallback direct lookup only if list came from offline fallback
  if (list === FALLBACK_PRODUCTS) {
    const apiBase = (process.env.NEXT_PUBLIC_API_URL || "https://api.clickkarte.com/api").replace(/\/+$/, "");
    try {
      const res = await fetch(`${apiBase}/products/${id}`, { signal: AbortSignal.timeout(8000) });
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const body = await res.json();
        if (body?.success && body.data) return body.data;
      }
    } catch {
      // Ignore unreachable product fallback
    }
  }

  return null;
}
