import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

const getStoredUser = () => {
  try {
    const stored = localStorage.getItem("jobTrackerUser");
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    localStorage.removeItem("jobTrackerUser");
    localStorage.removeItem("jobTrackerToken");
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("jobTrackerToken", data.token);
    localStorage.setItem("jobTrackerUser", JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", { name, email, password });
    localStorage.setItem("jobTrackerToken", data.token);
    localStorage.setItem("jobTrackerUser", JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("jobTrackerToken");
    localStorage.removeItem("jobTrackerUser");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
