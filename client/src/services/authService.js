import api from "./api.js";

export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);
export const getCurrentUser = () => api.get("/auth/me");
export const updateProfile = (data) => api.put("/auth/profile", data);
export const updatePassword = (data) => api.put("/auth/password", data);

export const getAuthErrorMessage = (error, fallback) => {
  if (!error.response) {
    return "Cannot reach the LegalEase server. Start the backend on port 5000, then try again.";
  }
  return error.response.data?.message || fallback;
};
