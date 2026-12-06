const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.clickkarte.com/api";

function buildUrl(path, params) {
  const cleanBase = BASE_URL.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  let url = `${cleanBase}${cleanPath}`;

  if (params && typeof params === "object") {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "") {
        search.append(key, String(val));
      }
    });
    const qs = search.toString();
    if (qs) {
      url += (url.includes("?") ? "&" : "?") + qs;
    }
  }
  return url;
}

async function request(method, path, data = null, config = {}) {
  const url = buildUrl(path, config.params);
  const headers = {
    "Content-Type": "application/json",
    ...(config.headers || {}),
  };

  if (typeof window !== "undefined") {
    try {
      const token = localStorage.getItem("leaves_customer_token");
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    } catch {}
  }

  const options = {
    method,
    headers,
  };

  if (data !== null && method !== "GET" && method !== "HEAD") {
    options.body = JSON.stringify(data);
  }

  const res = await fetch(url, options);
  let body = null;
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    body = await res.json();
  } else {
    const text = await res.text();
    try {
      body = JSON.parse(text);
    } catch {
      body = { success: res.ok, message: text || res.statusText };
    }
  }

  if (!res.ok) {
    const err = new Error(body?.message || res.statusText || "Request failed");
    err.status = res.status;
    err.data = body;
    throw err;
  }

  return body;
}

const api = {
  get: (path, config) => request("GET", path, null, config),
  post: (path, data, config) => request("POST", path, data, config),
  put: (path, data, config) => request("PUT", path, data, config),
  patch: (path, data, config) => request("PATCH", path, data, config),
  delete: (path, config) => request("DELETE", path, null, config),
};

export default api;
