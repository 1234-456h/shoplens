"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  type User,
} from "firebase/auth";

export type Role = "shopper" | "seller" | "admin";

type AuthContextType = {
  app: FirebaseApp | null;
  user: User | null;
  loading: boolean;
  role: Role;
  setRole: (r: Role) => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getFirebaseApp(): FirebaseApp {
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  };
  // Using globalThis to avoid re-init during HMR
  const g = globalThis as any;
  if (!g.__FIREBASE_APP__) {
    g.__FIREBASE_APP__ = initializeApp(config);
  }
  return g.__FIREBASE_APP__ as FirebaseApp;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [app, setApp] = useState<FirebaseApp | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRoleState] = useState<Role>(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("shoplens-role") : null;
    return (saved as Role) || "shopper";
  });

  useEffect(() => {
    try {
      const a = getFirebaseApp();
      setApp(a);
      const auth = getAuth(a);
      const unsub = onAuthStateChanged(auth, (u) => {
        setUser(u);
        setLoading(false);
      });
      return () => unsub();
    } catch (e) {
      console.error("Firebase init error", e);
      setLoading(false);
    }
  }, []);

  const setRole = (r: Role) => {
    setRoleState(r);
    if (typeof window !== "undefined") window.localStorage.setItem("shoplens-role", r);
  };

  const signInWithGoogle = async () => {
    if (!app) return;
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signOut = async () => {
    if (!app) return;
    const auth = getAuth(app);
    await fbSignOut(auth);
  };

  const value = useMemo<AuthContextType>(() => ({ app, user, loading, role, setRole, signInWithGoogle, signOut }), [app, user, loading, role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}