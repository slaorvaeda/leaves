import ProductDetail from "@/components/shop/ProductDetail";
import { getProductStaticParams } from "@/utils/productStaticParams";

export async function generateStaticParams() {
  return getProductStaticParams();
}

export default async function Page({ params }) {
  const { id } = await params;
  return <ProductDetail productId={id} isPremium={false} />;
}
