import ProductDetail from "@/components/shop/ProductDetail";
import { getProductStaticParams } from "@/utils/productStaticParams";
import { getBuildProductById, SITE_URL, SITE_NAME } from "@/utils/seoCatalog";

export async function generateStaticParams() {
  return getProductStaticParams();
}

function buildProductSummary(raw) {
  const name = raw?.name || "Leaves Salon & Home Care Product";
  const category = raw?.categoryName || raw?.category || "Skin Care";
  const priceNum = Number(raw?.price ?? 0);
  const priceLabel = Number.isFinite(priceNum) && priceNum > 0 ? `₹${priceNum.toFixed(0)}` : "";
  const rawDesc = (raw?.description || raw?.desc || "").trim();
  const baseDesc =
    rawDesc ||
    `Shop ${name} in ${category} from ${SITE_NAME} — affordable salon-grade & at-home skincare and hair care formulated for Indian salons and everyday beauty.`;
  const description = priceLabel && !baseDesc.includes("₹") ? `${baseDesc} Price: ${priceLabel}.` : baseDesc;

  return {
    name,
    category,
    priceNum: Number.isFinite(priceNum) ? priceNum : 0,
    description: description.slice(0, 160),
    image: raw?.imageUrl || raw?.image || "/prod_ceramide.png",
    inStock: raw?.stock === undefined ? true : Number(raw.stock) > 0,
    sku: raw?.sku || `LEAVES-${raw?.id || ""}`,
  };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const raw = await getBuildProductById(id);

  if (!raw) {
    return {
      title: "Product Details — Salon & Home Skin & Hair Care",
      description:
        "Leaves — Professional Salon & At-Home Skin Care and Hair Care. Explore facial kits, bleach creams, keratin hair masks, and pouches.",
      alternates: { canonical: `/product/${id}/` },
    };
  }

  const info = buildProductSummary(raw);
  const imageUrl = info.image.startsWith("http") ? info.image : `${SITE_URL}${info.image}`;
  const productKeywords = Array.from(
    new Set([
      info.name,
      info.category,
      `${info.name} price`,
      `${info.name} Leaves`,
      "Leaves Herbal",
      "Colorier Leaves",
      "Leaves salon skincare",
      "salon hair care India",
      "at-home facial & bleach",
    ])
  );

  return {
    title: `${info.name} — ${info.category}`,
    description: info.description,
    keywords: productKeywords,
    alternates: {
      canonical: `/product/${id}/`,
    },
    openGraph: {
      type: "website",
      title: `${info.name} | ${SITE_NAME}`,
      description: info.description,
      url: `${SITE_URL}/product/${id}/`,
      images: [{ url: imageUrl, alt: info.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${info.name} | ${SITE_NAME}`,
      description: info.description,
      images: [imageUrl],
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const raw = await getBuildProductById(id);

  let structuredData = null;
  if (raw) {
    const info = buildProductSummary(raw);
    const imageUrl = info.image.startsWith("http") ? info.image : `${SITE_URL}${info.image}`;
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: info.category,
              item: `${SITE_URL}/shop/?category=${encodeURIComponent(info.category)}`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: info.name,
              item: `${SITE_URL}/product/${id}/`,
            },
          ],
        },
        {
          "@type": "Product",
          name: info.name,
          image: [imageUrl],
          description: info.description,
          sku: info.sku,
          category: info.category,
          brand: { "@type": "Brand", name: "Leaves" },
          ...(info.priceNum > 0 && {
            offers: {
              "@type": "Offer",
              url: `${SITE_URL}/product/${id}/`,
              priceCurrency: "INR",
              price: info.priceNum.toFixed(2),
              availability: info.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            },
          }),
        },
      ],
    };
  }

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
      <ProductDetail productId={id} isPremium={false} />
    </>
  );
}
