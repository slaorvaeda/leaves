import { STORE_ID } from "@/utils/catalog";
import { PRODUCTS as FALLBACK_PRODUCTS } from "@/data/products";

/**
 * Fetches active product IDs for static export pre-rendering,
 * falling back to fallback IDs 1..500 if the API is unreachable at build time.
 */
export async function getProductStaticParams() {
  const apiBase = (process.env.NEXT_PUBLIC_API_URL || "https://api.clickkarte.com/api").replace(/\/+$/, "");
  const urls = [
    `${apiBase}/products?storeId=${STORE_ID}`,
    `https://api.clickkarte.com/api/products?storeId=${STORE_ID}`,
  ];

  const idSet = new Set(FALLBACK_PRODUCTS.map((p) => String(p.id)));
  for (let i = 1; i <= 500; i++) {
    idSet.add(String(i));
  }

  for (const url of urls) {
    try {
      const res = await fetch(url);
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const body = await res.json();
        if (body?.success && Array.isArray(body.data)) {
          body.data.forEach((p) => {
            if (p?.id !== undefined && p?.id !== null) {
              idSet.add(String(p.id));
            }
          });
          break;
        }
      }
    } catch {
      // Try next URL or use fallback ID range
    }
  }

  return Array.from(idSet).map((id) => ({ id }));
}
