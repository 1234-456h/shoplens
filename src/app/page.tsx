// server component

import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/mockData";

export default async function HomePage() {
  // add robust fetch with fallback to local mock data
  let featured: Product[] = [];
  try {
    const res = await fetch("https://fakestoreapi.com/products?limit=12", { cache: "no-store" });
    if (res.ok) {
      const data: any[] = await res.json();
      featured = data.map((item) => ({
        id: String(item.id),
        title: item.title,
        description: item.description,
        price: Math.round(Number(item.price) * 100),
        category: item.category || "Misc",
        image: item.image,
        rating: typeof item?.rating?.rate === "number" ? Math.max(0, Math.min(5, item.rating.rate)) : 4,
        sellerId: "external",
      }));
    } else {
      const m = await import("@/lib/mockData");
      featured = m.PRODUCTS.slice(0, 12);
    }
  } catch {
    const m = await import("@/lib/mockData");
    featured = m.PRODUCTS.slice(0, 12);
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2000&auto=format&fit=crop)",
          }}
        />
        <div className="absolute inset-0 bg-black/50 dark:bg-black/60" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-24 text-center text-white">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">ShopLens</h1>
          <p className="mt-3 text-lg text-white/90 max-w-2xl mx-auto">
            AI-driven product discovery, real-time chat, and analytics for a smarter shopping experience.
          </p>
          <div className="mt-8 max-w-2xl mx-auto">
            <SearchBar />
            <div className="mt-4 flex items-center justify-center gap-3 text-sm text-white/80">
              <span>Try:</span>
              <Link className="underline" href="/search?q=red%20running%20shoes%20under%20%E2%82%B92000">red running shoes under ₹2000</Link>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/dashboard" className="inline-block"><Button variant="default">Dashboard</Button></Link>
            <Link href="/search" className="inline-block"><Button variant="secondary">Browse Products</Button></Link>
            <Link href="/chat" className="inline-block"><Button variant="outline" className="text-white border-white/40 hover:bg-white/10">Open Chat</Button></Link>
            <Button asChild variant="outline" className="text-white border-white/40 hover:bg-white/10">
              <a href="/api/download-source" download>Download Source</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Role-based quick auth CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold text-lg">Shopper</h3>
            <p className="text-sm text-muted-foreground mt-1">Browse, chat with sellers, and place orders.</p>
            <Link href="/dashboard" className="inline-block mt-4"><Button>Continue</Button></Link>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold text-lg">Seller</h3>
            <p className="text-sm text-muted-foreground mt-1">Manage inventory and view sales analytics.</p>
            <Link href="/dashboard?role=seller" className="inline-block mt-4"><Button>Continue</Button></Link>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold text-lg">Admin</h3>
            <p className="text-sm text-muted-foreground mt-1">Approve sellers and monitor platform activity.</p>
            <Link href="/dashboard?role=admin" className="inline-block mt-4"><Button>Continue</Button></Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Featured products</h2>
          <Link href="/search" className="text-sm underline">See all</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}