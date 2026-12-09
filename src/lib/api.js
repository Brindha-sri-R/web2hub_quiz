const TOKEN_KEY = "web2hub_quiz_jwt";

// When served by Express (port 5000), relative "/api" works directly.
// When using the static esbuild dev server (port 5175+), point to Express on 5000.
export const API_BASE =
  typeof window !== "undefined" &&
  window.location.port &&
  window.location.port !== "5000"
    ? `${window.location.protocol}//${window.location.hostname}:5000/api`
    : "/api";

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function apiRequest(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}
