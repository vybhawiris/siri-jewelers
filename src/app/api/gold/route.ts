import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://www.goldapi.io/api/XAU/INR", {
      headers: {
        "x-access-token": process.env.GOLD_API_KEY!,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch gold rate" }, 
        { status: res.status }
      );
    }

    const data = await res.json();
    
    // GoldAPI returns price per ounce for 24K gold, convert to per gram
    const perOunce24k = Number(data?.price);
    const perGram24k = perOunce24k / 31.1034768;
    
    // 22K is approximately 91.67% of 24K (22/24)
    const perGram22k = perGram24k * (22 / 24);

    return NextResponse.json({
      price_gram_24k: Math.round(perGram24k),
      price_gram_22k: Math.round(perGram22k),
      currency: "INR",
      updated_at: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Gold API error:", err);
    return NextResponse.json(
      { error: "Something went wrong" }, 
      { status: 500 }
    );
  }
}