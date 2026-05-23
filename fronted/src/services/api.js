const API_BASE = process.env.REACT_APP_API_URL || "";

async function request(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error(
      "Cannot reach the server. Run «npm run dev» in the backend folder and «npm start» in fronted."
    );
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg =
      data.message ||
      (res.status === 503
        ? "Backend services are starting or MongoDB Atlas is unreachable. Check backend/.env and try again."
        : `Request failed (${res.status})`);
    throw new Error(msg);
  }
  return data;
}

export const api = {
  health: () => request("/api/health"),
  getMenu: (category) =>
    request(category ? `/api/menu?category=${category}` : "/api/menu"),
  register: (body) =>
    request("/api/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  createOrder: (body) =>
    request("/api/orders", { method: "POST", body: JSON.stringify(body) }),
  getMyOrders: () => request("/api/orders/my"),
  getOrdersByEmail: (email) =>
    request(`/api/orders/email/${encodeURIComponent(email)}`),
  sendContact: (body) =>
    request("/api/contact", { method: "POST", body: JSON.stringify(body) }),
};
