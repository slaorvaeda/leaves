const WHATSAPP_NUMBER = "919711110433";
const SITE_BASE = "https://leavesherbal.com";

/**
 * Builds a pre-filled WhatsApp enquiry URL for a Leaves Herbal product.
 */
export function buildProductEnquiryUrl(product, isPremium = false) {
  const name = product?.name || "Leaves Herbal Product";
  const price = product?.numericPrice ?? product?.price;
  const pricePart = price ? ` (₹${Number(price).toFixed(0)})` : "";
  const path = isPremium ? `/premium/product/${product?.id}/` : `/product/${product?.id}/`;
  const productUrl = product?.id ? `${SITE_BASE}${path}` : SITE_BASE;
  const message = `Hello Leaves Herbal, I would like to enquire about ${name}${pricePart}. Product link: ${productUrl}`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
