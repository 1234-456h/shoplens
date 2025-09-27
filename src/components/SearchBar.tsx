"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBar({ className = "" }: { className?: string }) {
  const [q, setQ] = useState("");
  const router = useRouter();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    router.push(`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  }

  return (
    <form onSubmit={onSubmit} className={`flex gap-2 ${className}`}>
      <Input
        placeholder="Search products e.g. red running shoes under ₹2000"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="h-11"
      />
      <Button type="submit" className="h-11 px-5" aria-label="Search">
        <Search className="h-4 w-4 mr-2" />
        Search
      </Button>
    </form>
  );
}