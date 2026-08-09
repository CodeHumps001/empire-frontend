"use client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export class ApiClientError extends Error {
  status: number;
  errors?: Record<string, string[] | undefined>;
  constructor(
    status: number,
    message: string,
    errors?: Record<string, string[] | undefined>,
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("dnc_token");
}

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "DELETE" | "PUT";
  body?: unknown;
  auth?: boolean;
  raw?: boolean; // when true, resolves to the raw Response (e.g. CSV downloads)
}

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = true, raw = false } = opts;

  const headers: Record<string, string> = {};
  if (body) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    // include credentials so cookies (if set) are sent in cross-origin requests
    credentials: "include",
  });

  if (raw) return res as unknown as T;

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const payload = isJson ? await res.json() : null;

  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("dnc_token");
    }
    throw new ApiClientError(
      res.status,
      payload?.message ?? "Something went wrong",
      payload?.errors,
    );
  }

  return payload?.data as T;
}

export const api = {
  get: <T>(path: string, opts?: Omit<RequestOptions, "method">) =>
    request<T>(path, { ...opts, method: "GET" }),
  post: <T>(
    path: string,
    body?: unknown,
    opts?: Omit<RequestOptions, "method" | "body">,
  ) => request<T>(path, { ...opts, method: "POST", body }),
  patch: <T>(
    path: string,
    body?: unknown,
    opts?: Omit<RequestOptions, "method" | "body">,
  ) => request<T>(path, { ...opts, method: "PATCH", body }),
  delete: <T>(path: string, opts?: Omit<RequestOptions, "method">) =>
    request<T>(path, { ...opts, method: "DELETE" }),
  rawGet: (path: string) =>
    request<Response>(path, { method: "GET", raw: true }),
};

export function setToken(token: string) {
  localStorage.setItem("dnc_token", token);
  try {
    // also set a cookie fallback so server-side or proxy requests can pick it up
    document.cookie = `auth=${encodeURIComponent(token)}; path=/; Secure; SameSite=None`;
  } catch (err) {
    /* ignore */
  }
}

export function clearToken() {
  localStorage.removeItem("dnc_token");
  try {
    document.cookie =
      "auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; Secure; SameSite=None";
  } catch (err) {
    /* ignore */
  }
}

export { API_URL };
