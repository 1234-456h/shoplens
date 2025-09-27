"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, MOCK_ORDERS, USERS } from "@/lib/mockData";
import AuthGate from "@/components/AuthGate";

export default function DashboardPage() {
  const role = useSearchParams().get("role") ?? "shopper";
  const mySellerId = "s1"; // mock current seller id

  return (
    <AuthGate>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <Link href="/search"><Button variant="secondary">Search Products</Button></Link>
        </div>
        <Tabs defaultValue={role} className="mt-6">
          <TabsList>
            <TabsTrigger value="shopper">Shopper</TabsTrigger>
            <TabsTrigger value="seller">Seller</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>

          <TabsContent value="shopper" className="space-y-6">
            <section>
              <h2 className="font-semibold mb-2">Recent Orders</h2>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_ORDERS.map((o) => {
                    const p = PRODUCTS.find((x) => x.id === o.productId);
                    return (
                      <TableRow key={o.id}>
                        <TableCell>{o.id}</TableCell>
                        <TableCell>{p?.title ?? "Unknown"}</TableCell>
                        <TableCell>{o.quantity}</TableCell>
                        <TableCell className="capitalize">{o.status}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
              <div className="mt-4"><Link href="/chat"><Button>Open Chat</Button></Link></div>
            </section>
          </TabsContent>

          <TabsContent value="seller" className="space-y-6">
            <section>
              <h2 className="font-semibold mb-2">Inventory</h2>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Rating</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PRODUCTS.filter((p) => p.sellerId === mySellerId).map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>{p.title}</TableCell>
                      <TableCell>{p.category}</TableCell>
                      <TableCell>₹{p.price}</TableCell>
                      <TableCell>{p.rating.toFixed(1)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-4 flex gap-2">
                <Button onClick={() => alert("Add product dialog (mock)")}>Add Product</Button>
                <Button variant="secondary" onClick={() => alert("View analytics (mock)")}>View Analytics</Button>
              </div>
            </section>

            <section>
              <h2 className="font-semibold mb-2">Sales Trend</h2>
              <div className="space-y-2">
                <div className="text-sm">This month</div>
                <Progress value={66} />
                <div className="text-xs text-muted-foreground">Up 12% vs last month</div>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="admin" className="space-y-6">
            <section>
              <h2 className="font-semibold mb-2">Users</h2>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {USERS.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>{u.name}</TableCell>
                      <TableCell className="capitalize">{u.role}</TableCell>
                      <TableCell>
                        {u.role === "seller" ? (
                          <Button size="sm" onClick={() => alert("Seller approved (mock)")}>Approve</Button>
                        ) : (
                          <Button size="sm" variant="secondary" onClick={() => alert("View activity (mock)")}>View</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </section>
            <section>
              <h2 className="font-semibold mb-2">Platform Stats</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg border p-4"><div className="text-sm text-muted-foreground">Active Users</div><div className="text-2xl font-semibold">1,240</div></div>
                <div className="rounded-lg border p-4"><div className="text-sm text-muted-foreground">Conversion Rate</div><div className="text-2xl font-semibold">3.2%</div></div>
                <div className="rounded-lg border p-4"><div className="text-sm text-muted-foreground">Orders (24h)</div><div className="text-2xl font-semibold">182</div></div>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </AuthGate>
  );
}