// API helper with automatic connection to Render backend and local fallback
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://stydent-dashboard.onrender.com';

export async function fetchFromAPI(endpoint, options = {}) {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`[CampusConnect API] Failed to fetch from backend at ${endpoint}:`, err.message);
    return null;
  }
}
