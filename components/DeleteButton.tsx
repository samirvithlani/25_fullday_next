"use client";

import { useRouter } from "next/navigation";
import { delteProduct } from "@/lib/api";

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    await delteProduct(id);
    router.refresh();
  }

  return <button onClick={handleDelete}>DELETE</button>;
}
