import { Suspense } from "react";
import { getProducts } from "@/lib/api";
import DeleteButton from "@/components/DeleteButton";

async function DemoProductList() {
  const productData = await getProducts();

  return (
    <ul>
      {productData?.map((p) => (
        <li key={p._id}>
          {p.name} <DeleteButton id={p._id} />
        </li>
      ))}
    </ul>
  );
}

export default function DemoPage() {
  return (
    <main>
      <h1>PRODUCT API CALLED...</h1>
      <Suspense fallback={<p>Loading products...</p>}>
        <DemoProductList />
      </Suspense>
    </main>
  );
}
