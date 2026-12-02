import { Suspense } from "react";
import findById from "@/lib/products";

async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = findById(id);

  return (
    <main>
      <h1>Product Detail {id}</h1>
      {product?.name}
    </main>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductDetail params={params} />
    </Suspense>
  );
}