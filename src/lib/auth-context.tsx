"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, setToken, clearToken } from "./api";
import { User, Hospital } from "@/types";

interface RegisterHospitalInput {
  hospitalName: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  radiusMeters?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
}

interface AuthContextValue {
  user: User | null;
  hospital: Hospital | null;
  loading: boolean;
  login: (hospitalSlug: string, email: string, password: string) => Promise<User>;
  registerHospital: (input: RegisterHospitalInput) => Promise<{ hospital: { name: string; slug: string }; adminEmail: string }>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refresh = useCallback(async () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("dnc_token") : null;
    if (!token) {
      setUser(null);
      setHospital(null);
      setLoading(false);
      return;
    }
    try {
      const data = await api.get<{ user: User; hospital: Hospital }>("/auth/me");
      setUser(data.user);
      setHospital(data.hospital);
    } catch {
      clearToken();
      setUser(null);
      setHospital(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(async (hospitalSlug: string, email: string, password: string) => {
    const data = await api.post<{ token: string; user: User; hospital: Hospital }>(
      "/auth/login",
      { hospitalSlug, email, password },
      { auth: false },
    );
    setToken(data.token);
    setUser(data.user);
    setHospital(data.hospital);
    return data.user;
  }, []);

  const registerHospital = useCallback(async (input: RegisterHospitalInput) => {
    // Deliberately does NOT setToken/setUser/setHospital here - the hospital
    // is created as PENDING and can't be used until a SUPER_ADMIN approves
    // it, so there's nothing to log into yet. The register page shows a
    // "pending approval" confirmation instead of redirecting to a dashboard.
    return api.post<{ hospital: { name: string; slug: string }; adminEmail: string }>(
      "/auth/register",
      input,
      { auth: false },
    );
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
    setHospital(null);
    router.push("/login");
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, hospital, loading, login, registerHospital, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
