import { PRODUCTS as FALLBACK_PRODUCTS } from "@/data/products";
import { getBuildCatalogProducts } from "@/utils/seoCatalog";

/**
 * Fetches active product IDs for static export pre-rendering,
 * falling back to fallback IDs 1..500 if the API is unreachable at build time.
 */
export async function getProductStaticParams() {
  const idSet = new Set(FALLBACK_PRODUCTS.map((p) => String(p.id)));
  for (let i = 1; i <= 500; i++) {
    idSet.add(String(i));
  }

  try {
    const products = await getBuildCatalogProducts();
    if (Array.isArray(products)) {
      products.forEach((p) => {
        if (p?.id !== undefined && p?.id !== null) {
          idSet.add(String(p.id));
        }
      });
    }
  } catch {
    // Use fallback ID range
  }

  return Array.from(idSet).map((id) => ({ id }));
}
