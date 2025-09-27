export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number; // 0-5
  sellerId: string;
};

export const CATEGORIES = [
  "Shoes",
  "Electronics",
  "Books",
  "Clothing",
  "Accessories",
  "Home",
  "Sports",
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Red Running Shoes",
    description: "Lightweight, breathable running shoes ideal for daily jogs.",
    price: 1999,
    category: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop",
    rating: 4.5,
    sellerId: "s1",
  },
  {
    id: "p2",
    title: "Noise Cancelling Headphones",
    description: "Crystal clear sound with active noise cancellation.",
    price: 5999,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1518441902110-44ca5f2d8a1b?q=80&w=1600&auto=format&fit=crop",
    rating: 4.7,
    sellerId: "s2",
  },
  {
    id: "p3",
    title: "Blue Denim Jacket",
    description: "Classic fit denim jacket for all seasons.",
    price: 2499,
    category: "Clothing",
    image:
      "https://images.unsplash.com/photo-1548883354-94bcfe321c63?q=80&w=1600&auto=format&fit=crop",
    rating: 4.2,
    sellerId: "s1",
  },
  {
    id: "p4",
    title: "Ergonomic Office Chair",
    description: "Adjustable support for long working hours.",
    price: 8999,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1616628188471-8b6a2c5f7e34?q=80&w=1600&auto=format&fit=crop",
    rating: 4.6,
    sellerId: "s3",
  },
  {
    id: "p5",
    title: "Stainless Steel Water Bottle",
    description: "Keeps drinks cold for 24h and hot for 12h.",
    price: 799,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1617038260897-1bcbec219ddb?q=80&w=1600&auto=format&fit=crop",
    rating: 4.1,
    sellerId: "s2",
  },
  {
    id: "p6",
    title: "Programming TypeScript Book",
    description: "Master modern TypeScript patterns and practices.",
    price: 1499,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1600&auto=format&fit=crop",
    rating: 4.8,
    sellerId: "s4",
  },
  {
    id: "p7",
    title: "Trail Running Shoes",
    description: "Grip and comfort for off-road adventures.",
    price: 2499,
    category: "Shoes",
    image:
      "https://images.unsplash.com/photo-1520451644838-906a72aa7ab2?q=80&w=1600&auto=format&fit=crop",
    rating: 4.3,
    sellerId: "s5",
  },
];

export type Order = {
  id: string;
  productId: string;
  quantity: number;
  status: "confirmed" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
};

export const MOCK_ORDERS: Order[] = [
  { id: "o1", productId: "p1", quantity: 1, status: "delivered", createdAt: new Date().toISOString() },
  { id: "o2", productId: "p2", quantity: 2, status: "shipped", createdAt: new Date().toISOString() },
];

export const USERS = [
  { id: "u1", name: "Alice Shopper", role: "shopper" },
  { id: "u2", name: "Bob Seller", role: "seller" },
  { id: "u3", name: "Eve Admin", role: "admin" },
];