import ProductDetail from "@/components/shop/ProductDetail";

export default async function Page({ params }) {
  const { id } = await params;
  return <ProductDetail productId={id} isPremium={false} />;
}
