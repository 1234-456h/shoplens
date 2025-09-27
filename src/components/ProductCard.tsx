"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import type { Product } from "@/lib/mockData";

type Props = {
  product: Product;
  onAddToCart?: (p: Product) => void;
};

export default function ProductCard({ product, onAddToCart }: Props) {
  // Safeguards to avoid runtime errors from unexpected data
  const safeRating = Number.isFinite(product?.rating) ? Number(product.rating) : 0;
  const rounded = Math.max(0, Math.min(5, Math.round(safeRating)));
  const ratingLabel = Number.isFinite(safeRating) ? safeRating.toFixed(1) : "0.0";

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow h-full flex flex-col">
      <CardHeader className="p-0">
        <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
          <img
            src={product.image || "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop"}
            alt={product.title || "Product image"}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-2 p-4 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold line-clamp-1">{product.title || "Untitled"}</h3>
          <Badge variant="secondary" className="shrink-0">₹{product.price}</Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">{product.description || ""}</p>
        <div className="flex items-center gap-1 text-amber-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${i + 1 <= rounded ? "fill-amber-500" : "opacity-30"}`} />
          ))}
          <span className="ml-1 text-xs text-muted-foreground">{ratingLabel}</span>
        </div>
        <div className="text-xs text-muted-foreground">Category: {product.category || "Misc"}</div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={() => onAddToCart?.(product)}>
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}