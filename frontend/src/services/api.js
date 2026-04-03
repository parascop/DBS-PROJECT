const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";

export async function fetchProjects(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });

  const response = await fetch(`${API_BASE}/projects?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Unable to fetch projects");
  }
  return response.json();
}

export async function fetchAnalytics() {
  const response = await fetch(`${API_BASE}/analytics/summary`);
  if (!response.ok) {
    throw new Error("Unable to fetch analytics");
  }
  return response.json();
}

