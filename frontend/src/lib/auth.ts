export type AppRole = "ADMIN" | "MANAGER" | "MEMBER";
export type AppCountry = "INDIA" | "AMERICA";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: AppRole;
  country: AppCountry;
}

export function setAuth(token: string, user: AuthUser) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function getUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("user");
  return raw ? (JSON.parse(raw) as AuthUser) : null;
}

export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
