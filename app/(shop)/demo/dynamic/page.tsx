import { Suspense } from "react";
import { connection } from "next/server";
import { getRandomQuote } from "@/lib/api";

async function DynamicQuote() {
  await connection();
  const data = await getRandomQuote();
  const time = new Date().toLocaleTimeString();

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Dynamic</h1>
      <p>{data.quote}</p>
      <p>- {data.author}</p>
      <p>Time: {time}</p>
    </main>
  );
}

export default function DynamicPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading...</p>}>
      <DynamicQuote />
    </Suspense>
  );
}
