import React, { createContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import * as authService from "../services/authService.js";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem("legalease_token");
      const cachedUser = localStorage.getItem("legalease_user");

      if (token && cachedUser) {
        try {
          setUser(JSON.parse(cachedUser));
          const { data } = await authService.getCurrentUser();
          setUser(data.user);
          localStorage.setItem("legalease_user", JSON.stringify(data.user));
        } catch (err) {
          localStorage.removeItem("legalease_token");
          localStorage.removeItem("legalease_user");
          setUser(null);
        }
      }
      setLoading(false);
    };
    bootstrap();
  }, []);

  const login = useCallback(async (credentials) => {
    const { data } = await authService.loginUser(credentials);
    localStorage.setItem("legalease_token", data.token);
    localStorage.setItem("legalease_user", JSON.stringify(data.user));
    setUser(data.user);
    toast.success(`Welcome back, ${data.user.name.split(" ")[0]}!`);
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const { data } = await authService.registerUser(payload);
    localStorage.setItem("legalease_token", data.token);
    localStorage.setItem("legalease_user", JSON.stringify(data.user));
    setUser(data.user);
    toast.success("Account created successfully!");
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("legalease_token");
    localStorage.removeItem("legalease_user");
    setUser(null);
    toast.success("Signed out");
  }, []);

  const updateUser = useCallback((updated) => {
    setUser(updated);
    localStorage.setItem("legalease_user", JSON.stringify(updated));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
