"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth, type Role } from "@/components/AuthProvider";

export default function AuthPage() {
  const { user, signInWithGoogle, signOut, role, setRole } = useAuth();

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-semibold">Authentication</h1>
      <p className="text-sm text-muted-foreground mt-1">Firebase Google sign-in with role selection.</p>

      <div className="mt-6 rounded-lg border p-6 space-y-4">
        {user ? (
          <div className="space-y-3">
            <div className="text-sm">Signed in as <span className="font-medium">{user.displayName ?? user.email}</span></div>
            <div>
              <label className="text-sm font-medium">Role</label>
              <Select value={role} onValueChange={(v) => setRole(v as Role)}>
                <SelectTrigger className="mt-2"><SelectValue placeholder="Select role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="shopper">Shopper</SelectItem>
                  <SelectItem value="seller">Seller</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-2">Your dashboard will default to the selected role.</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => (window.location.href = `/dashboard?role=${role}`)}>Go to Dashboard</Button>
              <Button variant="secondary" onClick={() => (window.location.href = "/search")}>Browse</Button>
              <Button variant="outline" onClick={signOut}>Sign out</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-sm">You are currently signed out.</div>
            <Button onClick={signInWithGoogle}>Continue with Google</Button>
          </div>
        )}
      </div>
    </div>
  );
}