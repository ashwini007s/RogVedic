const API_BASE = "/api";

export async function fetchFilters() {
  const res = await fetch(`${API_BASE}/filters`);
  if (!res.ok) throw new Error("Failed to fetch filters");
  return res.json();
}

export async function searchHospitals(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== null) {
      query.set(key, value);
    }
  });
  const res = await fetch(`${API_BASE}/hospitals?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to search hospitals");
  return res.json();
}

export async function fetchHospital(id) {
  const res = await fetch(`${API_BASE}/hospitals/${id}`);
  if (!res.ok) throw new Error("Hospital not found");
  return res.json();
}

export async function askAssistant({ question, hospitals, history, currency }) {
  const res = await fetch(`${API_BASE}/assistant`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, hospitals, history, currency }),
  });
  if (!res.ok) {
    let message = "Failed to fetch response";
    try {
      const err = await res.json();
      message = err.error || message;
    } catch {}
    throw new Error(message);
  }
  return res.json();
}
