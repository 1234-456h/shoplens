"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "./AuthProvider";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-6 text-sm text-muted-foreground">Checking authentication…</div>;
  if (!user) {
    return (
      <div className="p-6 max-w-md mx-auto text-center space-y-3">
        <h2 className="text-xl font-semibold">Sign in required</h2>
        <p className="text-sm text-muted-foreground">Please sign in to access this page.</p>
        <Link href="/auth"><Button>Go to Sign In</Button></Link>
      </div>
    );
  }
  return <>{children}</>;
}