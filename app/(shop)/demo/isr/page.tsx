import { cacheLife } from "next/cache";
import { getRandomQuote } from "@/lib/api";

export default async function IsrPage() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 10, expire: 3600 });
  const data = await getRandomQuote();
  const time = new Date().toLocaleTimeString();

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">ISR (10s)</h1>
      <p>{data.quote}</p>
      <p>- {data.author}</p>
      <p>Time: {time}</p>
    </main>
  );
}
