import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const api = axios.create({ baseURL: API_BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function signup(email, password) {
  const { data } = await api.post("/auth/signup", { email, password });
  return data;
}

export async function login(email, password) {
  // FastAPI's OAuth2PasswordRequestForm expects form-encoded data.
  const form = new URLSearchParams();
  form.append("username", email);
  form.append("password", password);

  const { data } = await api.post("/auth/login", form, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return data;
}

export async function fetchMe() {
  const { data } = await api.get("/auth/me");
  return data;
}

export async function createPreview(url) {
  const { data } = await api.post("/previews", { url });
  return data;
}

export async function listPreviews() {
  const { data } = await api.get("/previews");
  return data;
}

export default api;
