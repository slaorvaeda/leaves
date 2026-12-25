import { getBuildCatalogProducts, SITE_URL } from "@/utils/seoCatalog";

export const dynamic = "force-static";

export default async function sitemap() {
  const now = new Date();
  const products = await getBuildCatalogProducts();

  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/shop/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const productRoutes = (Array.isArray(products) ? products : [])
    .filter((p) => p && p.id !== undefined && p.id !== null && p.isActive !== 0 && p.isActive !== false)
    .map((p) => ({
      url: `${SITE_URL}/product/${p.id}/`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...productRoutes];
}
