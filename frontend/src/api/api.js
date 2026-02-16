import axios from "axios";

/*
  Environment Handling:
  - Development → uses VITE_API_BASE_URL from .env
  - Production → uses VITE_API_BASE_URL from .env.production
  - No localhost fallback
*/

let BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!BASE_URL) {
  throw new Error(
    "VITE_API_BASE_URL is not defined. Please configure your environment variables."
  );
}

// Remove trailing slash if exists
BASE_URL = BASE_URL.replace(/\/+$/, "");

const API = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds timeout safety
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

// ================= RESPONSE INTERCEPTOR =================
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Network error (server down, DNS issue, etc.)
    if (!error.response) {
      console.error("Network error:", error.message);
      return Promise.reject({
        success: false,
        error: "Network error. Please try again later.",
      });
    }

    // Server responded with error
    const { status, data } = error.response;

    console.error("API error:", status, data);

    return Promise.reject({
      success: false,
      status,
      error: data?.error || "Something went wrong.",
    });
  }
);

export default API;
