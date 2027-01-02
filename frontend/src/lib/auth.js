export const API_BASE = "http://localhost:5000";

export function getToken() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("token") || "";
}

export function setToken(token) {
  if (typeof window === "undefined") return;
  localStorage.setItem("token", token);
}

export function clearToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
}

export function getAuthHeaders() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export function getSafeNextPath(rawPath, fallback = "/browse-chapter") {
  if (!rawPath || typeof rawPath !== "string") return fallback;
  if (rawPath.startsWith("/") && !rawPath.startsWith("//")) {
    return rawPath;
  }
  return fallback;
}

export async function fetchProfile() {
  const token = getToken();
  if (!token) {
    return { unauthorized: true, user: null };
  }

  const res = await fetch(`${API_BASE}/user/me`, {
    method: "GET",
    headers: getAuthHeaders(),
    cache: "no-store",
  });

  if (res.status === 401 || res.status === 403) {
    clearToken();
    return { unauthorized: true, user: null };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Could not load your profile.");
  }

  return { unauthorized: false, user: data.user };
}

export async function saveChapterProgress(payload) {
  const token = getToken();
  if (!token) {
    return { unauthorized: true, user: null };
  }

  const res = await fetch(`${API_BASE}/user/progress`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  if (res.status === 401 || res.status === 403) {
    clearToken();
    return { unauthorized: true, user: null };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Could not save progress.");
  }

  return { unauthorized: false, user: data.user };
}

export async function fetchLeaderboard() {
  const token = getToken();
  if (!token) {
    return { unauthorized: true, leaderboard: [] };
  }

  const res = await fetch(`${API_BASE}/user/leaderboard`, {
    method: "GET",
    headers: getAuthHeaders(),
    cache: "no-store",
  });

  if (res.status === 401 || res.status === 403) {
    clearToken();
    return { unauthorized: true, leaderboard: [] };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Could not load leaderboard.");
  }

  return { unauthorized: false, leaderboard: data.leaderboard || [] };
}
