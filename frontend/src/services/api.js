
const API_URL = import.meta.env.VITE_API_URL;

export async function apiRequest(endpoint, { method = "GET", token, body } = {}) {
  const response = await fetch(`${API_URL}/api/v1${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(result.message || "API request failed");
    error.status = response.status;
    error.data = result;
    throw error;
  }

  return result;
}
