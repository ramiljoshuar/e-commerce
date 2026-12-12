export async function api(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch("/api" + path, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    let message = "Something went wrong. Try again.";
    try { message = (await res.json()).message || message; } catch { /* no body */ }
    if (res.status === 401 && token) message = "Your session has expired. Sign in again.";
    throw new Error(message);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
