import axios from 'axios'

// ─────────────────────────────────────────────────
// BASE URL
// Reads from .env file if available, otherwise uses localhost
// In your .env file: VITE_BACKEND_URL=http://localhost:8000/api/v1/
// ─────────────────────────────────────────────────
const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000/api/v1/";

// ─────────────────────────────────────────────────
// CREATE AXIOS INSTANCE
//
// axios.create() makes a custom version of axios with preset settings.
// Every request made using axiosInstance will automatically use these settings.
//
// withCredentials: true
//   → Tells the browser to include HTTP-only cookies in every request
//   → This is how your accessToken and refreshToken cookies are sent to the backend
//   → Without this, the browser would NOT send cookies (cross-origin security rule)
// ─────────────────────────────────────────────────
const axiosInstance = axios.create({
    baseURL,
    withCredentials: true, // Always send cookies (accessToken, refreshToken) automatically
});


// ─────────────────────────────────────────────────
// REQUEST INTERCEPTOR
//
// Runs BEFORE every request is sent to the backend.
// Think of it as: "Just before sending, do this first."
//
// WHAT IT DOES:
// Reads the token saved in localStorage after login.
// Adds it to the request as: Authorization: Bearer <token>
//
// WHY DO WE NEED THIS if we already have withCredentials?
// Your backend's verifyJWT middleware checks:
//   1. req.cookies?.accessToken   ← from HTTP-only cookie (automatic)
//   2. req.header("Authorization") ← from this interceptor
//
// Having BOTH means your API works with:
//   ✅ Browser (cookie-based) 
//   ✅ Mobile apps or tools like Postman (header-based)
// ─────────────────────────────────────────────────
axiosInstance.interceptors.request.use(
    (config) => {
        // Read the token we saved in localStorage during login
        // In Login.jsx: localStorage.setItem("token", response.data.token)
        const token = localStorage.getItem("token");

        if (token) {
            // Add the token to the Authorization header of the request
            // Format: "Bearer eyJhbGciOiJIUzI1NiIsInR5..."
            // Your backend reads this in: req.header("Authorization")?.replace("Bearer ", "")
            config.headers.Authorization = `Bearer ${token}`;
        }

        // MUST return config — this is the modified request settings
        return config;
    },
    (error) => {
        // If something goes wrong BEFORE the request is sent
        return Promise.reject(error);
    }
);


// ─────────────────────────────────────────────────
// RESPONSE INTERCEPTOR
//
// Runs AFTER every response comes back from the backend.
// Think of it as: "Just after receiving, check this."
//
// WHAT IT DOES:
// Case 1 — Success (2xx status): Just pass the response through, no changes
// Case 2 — 401 Unauthorized: Token is invalid/expired → clear everything → go to /login
//
// WHY IS THIS USEFUL?
// Without this, if your token expires while the user is using the app,
// they'd see a confusing error message. With this, they're automatically
// sent to the login page cleanly.
// ─────────────────────────────────────────────────
axiosInstance.interceptors.response.use(
    (response) => {
        // ✅ Request was successful — just return the response as-is
        return response;
    },
    (error) => {
        // ❌ Request failed — check why

        // error.response?.status → the HTTP status code from the server
        // 401 = "Unauthorized" — means token is missing, invalid, or expired
        if (error.response?.status === 401) {

            // Only redirect to login if we're NOT already on the login page
            // (prevents an infinite redirect loop)
            if (!window.location.pathname.includes("/login")) {
                console.warn("⚠️ Session expired or unauthorized. Redirecting to login...");

                // Clear the saved token from localStorage
                // This ensures ProtectedRoute also blocks access on next visit
                localStorage.removeItem("token");
                localStorage.removeItem("userId");

                // Redirect to login page
                // We use window.location.href instead of navigate() because
                // this code runs OUTSIDE of React components (no access to hooks here)
                window.location.href = "/login";
            }
        }

        // Always reject the error so the calling code (e.g. try/catch in Login.jsx)
        // can still handle it if needed
        return Promise.reject(error);
    }
);


export { axiosInstance }