import { cacheLife } from "next/cache";
import { getRandomQuote } from "@/lib/api";

export default async function StaticPage() {
  "use cache";
  cacheLife("max");
  const data = await getRandomQuote();
  const time = new Date().toLocaleTimeString();

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Static</h1>
      <p>{data.quote}</p>
      <p>- {data.author}</p>
      <p>Time: {time}</p>
    </main>
  );
}
