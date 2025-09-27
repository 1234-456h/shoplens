"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { type Product } from "@/lib/mockData";

function parsePriceFromQuery(q: string | null): number | null {
  if (!q) return null;
  const match = q.match(/(?:under|below|<=|less than)\s*₹?\s*(\d+)/i);
  if (match) return parseInt(match[1], 10);
  return null;
}

export default function SearchPage() {
  const params = useSearchParams();
  const initialQ = params.get("q") ?? "";
  const [q, setQ] = useState(initialQ);
  const [category, setCategory] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(parsePriceFromQuery(initialQ) ?? 10000);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    setQ(initialQ);
    const p = parsePriceFromQuery(initialQ);
    if (p) setMaxPrice(p);
  }, [initialQ]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data: any[] = await res.json();
        const mapped: Product[] = data.map((item) => ({
          id: String(item.id),
          title: item.title,
          description: item.description,
          price: Math.round(Number(item.price) * 100),
          category: item.category || "Misc",
          image: item.image,
          rating: typeof item?.rating?.rate === "number" ? Math.max(0, Math.min(5, item.rating.rate)) : 4,
          sellerId: "external",
        }));
        if (!mounted) return;
        setProducts(mapped);
        setCategories(Array.from(new Set(mapped.map((p) => p.category))));
      } catch {
        import("@/lib/mockData").then((m) => {
          if (!mounted) return;
          setProducts(m.PRODUCTS);
          setCategories(Array.from(new Set(m.PRODUCTS.map((p) => p.category))));
        });
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return products.filter((p) => {
      const text = `${p.title} ${p.description} ${p.category}`.toLowerCase();
      const matchesWords = words.length ? words.every((w) => text.includes(w)) : true;
      const matchesCategory = category === "all" ? true : p.category === category;
      const matchesPrice = p.price <= maxPrice;
      return matchesWords && matchesCategory && matchesPrice;
    });
  }, [q, category, maxPrice, products]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-semibold">Search products</h1>
      <div className="mt-4">
        <SearchBar />
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1 space-y-6">
          <div>
            <label className="text-sm font-medium">Keyword</label>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. red shoes" className="mt-2" />
          </div>
          <div>
            <label className="text-sm font-medium">Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="mt-2"><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium flex items-center justify-between">
              <span>Max Price</span>
              <span className="text-muted-foreground">₹{maxPrice}</span>
            </label>
            <div className="px-1 mt-2">
              <Slider value={[maxPrice]} onValueChange={(v) => setMaxPrice(v[0])} min={0} max={10000} step={100} />
            </div>
          </div>
          <Button variant="secondary" onClick={() => { setQ(""); setCategory("all"); setMaxPrice(10000); }}>Reset</Button>
        </aside>

        <main className="md:col-span-3">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-muted-foreground">{results.length} result(s)</div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p: Product) => (
              <ProductCard key={p.id} product={p} onAddToCart={() => alert(`Added ${p.title} to cart`)} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}