import Image from "next/image";

async function getGoldRate() {
  try {
    // Remove GOLD_API_BASE, just use relative path
    const res = await fetch("http://localhost:3000/api/gold", {
      cache: "no-store",
    });
    
    if (!res.ok) {
      console.error("API fetch failed:", res.status);
      throw new Error("Failed to fetch");
    }
    
    const data = await res.json();
    console.log("Gold data:", data); // Debug log
    return data;
  } catch (error) {
    console.error("Gold rate fetch error:", error);
    return { price_gram_24k: null, price_gram_22k: null };
  }
}

export default async function Home() {
  const gold = await getGoldRate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/logo.svg"
          alt="Siri Jewellers Logo"
          width={1000}
          height={200}
          priority
        />

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Today Gold Rates in Indian Rupees (INR)
          </h1>

          {gold?.price_gram_24k ? (
            <div className="text-lg leading-8 text-zinc-600 dark:text-zinc-400 space-y-2">
              <p>
                <span className="font-semibold text-black dark:text-zinc-100">
                  24K Gold Rate:
                </span>{" "}
                ₹{Number(gold.price_gram_24k).toLocaleString("en-IN")} / gram
              </p>
              <p>
                <span className="font-semibold text-black dark:text-zinc-100">
                  22K Gold Rate:
                </span>{" "}
                ₹{Number(gold.price_gram_22k).toLocaleString("en-IN")} / gram
              </p>
            </div>
          ) : (
            <p className="text-lg text-zinc-500">Fetching today’s gold rates...</p>
          )}
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          {/* Future buttons / navigation can go here */}
        </div>
      </main>
    </div>
  );
}
