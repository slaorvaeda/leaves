import api from "./api";
import { PRODUCTS as FALLBACK_PRODUCTS } from "@/data/products";

export const STORE_ID = "leaves-store-uuid-1111-2222";

const CACHE_TTL_MS = 60 * 1000;
let productsCache = { data: null, ts: 0, promise: null };
let categoriesCache = { data: null, ts: 0, promise: null };

export function normalizeProduct(raw) {
  if (!raw) return null;
  const meta =
    raw.metadata && typeof raw.metadata === "object"
      ? raw.metadata
      : typeof raw.metadata === "string"
        ? (() => {
            try {
              return JSON.parse(raw.metadata);
            } catch {
              return {};
            }
          })()
        : {};

  const image = raw.imageUrl || raw.image || "/prod_ceramide.png";
  const gallery = Array.isArray(meta.images) ? meta.images.filter(Boolean) : [];
  const allImages = [image, ...gallery].filter(
    (img, idx, arr) => img && arr.indexOf(img) === idx
  );

  const rating = Number(meta.rating ?? raw.rating ?? 4.8);
  const formattedRating = Number.isFinite(rating) ? Number(rating.toFixed(1)) : 4.8;

  const reviews = String(meta.reviews ?? raw.reviews ?? "120");
  const desc = raw.description || raw.desc || "";
  const details = meta.details || raw.details || desc;
  const tag =
    meta.tag ||
    raw.tag ||
    (Array.isArray(raw.marks) && raw.marks.length > 0 ? raw.marks[0].name : "");

  const numericPrice = Number(raw.price ?? 0);

  return {
    ...raw,
    id: Number(raw.id) || raw.id,
    name: raw.name || "Untitled Product",
    desc,
    description: desc,
    details,
    price: Number.isFinite(numericPrice) ? numericPrice.toFixed(2) : "0.00",
    numericPrice,
    mrp: raw.mrp !== null && raw.mrp !== undefined ? Number(raw.mrp) : null,
    image,
    imageUrl: image,
    images: gallery,
    allImages,
    category: raw.categoryName || raw.category || "Skin Care",
    tag,
    rating: formattedRating,
    reviews,
    stock: Number(raw.stock ?? 0),
    sku: raw.sku || raw.skuId || meta.sku || null,
    hsnCode: raw.hsnCode || raw.hsn || meta.hsnCode || null,
    marks: Array.isArray(raw.marks) ? raw.marks : [],
    links: Array.isArray(raw.links) ? raw.links : [],
    options: Array.isArray(raw.options) ? raw.options : [],
    variants: Array.isArray(raw.variants) ? raw.variants : [],
    directions: meta.showDirections !== false ? meta.directions || "" : "",
    ingredients: meta.showIngredients !== false ? meta.ingredients || "" : "",
    metadata: meta,
    isActive: raw.isActive !== 0 && raw.isActive !== false && meta.isActive !== false,
  };
}

export async function fetchStoreProducts({ force = false } = {}) {
  const now = Date.now();
  if (!force && productsCache.data && now - productsCache.ts < CACHE_TTL_MS) {
    return productsCache.data;
  }
  if (!force && productsCache.promise) {
    return productsCache.promise;
  }

  productsCache.promise = api
    .get("/products", { params: { storeId: STORE_ID } })
    .then((res) => {
      if (res?.success && Array.isArray(res.data)) {
        const normalized = res.data
          .map(normalizeProduct)
          .filter((p) => p && p.isActive);
        productsCache = { data: normalized, ts: Date.now(), promise: null };
        return normalized;
      }
      throw new Error("Unexpected products response");
    })
    .catch((err) => {
      console.error("Failed to fetch Leaves products from CPanel API:", err);
      productsCache.promise = null;
      if (productsCache.data) return productsCache.data;
      return FALLBACK_PRODUCTS.map(normalizeProduct);
    });

  return productsCache.promise;
}

export async function fetchProductDetails(id) {
  if (!id) return null;
  try {
    const res = await api.get(`/products/${id}`);
    if (res?.success && res.data) {
      return normalizeProduct(res.data);
    }
  } catch (err) {
    console.warn(`Direct product fetch failed for #${id}:`, err?.message);
  }

  // Fallback: look inside store catalog list
  const list = await fetchStoreProducts();
  return list.find((p) => String(p.id) === String(id)) || null;
}

export async function fetchStoreCategories({ force = false } = {}) {
  const now = Date.now();
  if (!force && categoriesCache.data && now - categoriesCache.ts < CACHE_TTL_MS) {
    return categoriesCache.data;
  }
  if (!force && categoriesCache.promise) {
    return categoriesCache.promise;
  }

  categoriesCache.promise = api
    .get("/categories", { params: { storeId: STORE_ID } })
    .then((res) => {
      if (res?.success && Array.isArray(res.data)) {
        categoriesCache = { data: res.data, ts: Date.now(), promise: null };
        return res.data;
      }
      return [];
    })
    .catch((err) => {
      console.error("Failed to fetch Leaves categories:", err);
      categoriesCache.promise = null;
      return categoriesCache.data || [];
    });

  return categoriesCache.promise;
}

export function isPremiumProduct(product) {
  if (!product) return false;
  const tag = (product.tag || "").toLowerCase();
  const name = (product.name || "").toLowerCase();
  const hasPremiumMark =
    Array.isArray(product.marks) &&
    product.marks.some((m) => (m.name || "").toLowerCase().includes("premium"));
  return (
    tag === "premium" ||
    hasPremiumMark ||
    name.includes("l'or celeste") ||
    name.includes("celeste") ||
    name.includes("gold")
  );
}
