import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

const normalizeUser = (user) => {
  if (!user) {
    return null;
  }

  return {
    id: user.id || user._id,
    fullName: user.fullName,
    email: user.email,
    batchYear: user.batchYear,
    role: user.role
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("student_showcase_user");
    return storedUser ? normalizeUser(JSON.parse(storedUser)) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("student_showcase_token");

    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me")
      .then((response) => {
        const nextUser = normalizeUser(response.data.user);
        setUser(nextUser);
        localStorage.setItem("student_showcase_user", JSON.stringify(nextUser));
      })
      .catch(() => {
        localStorage.removeItem("student_showcase_token");
        localStorage.removeItem("student_showcase_user");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const persistAuth = (payload) => {
    const nextUser = normalizeUser(payload.user);
    localStorage.setItem("student_showcase_token", payload.token);
    localStorage.setItem("student_showcase_user", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const login = async (formData) => {
    const response = await api.post("/auth/login", formData);
    persistAuth(response.data);
    return response.data;
  };

  const signup = async (formData) => {
    const response = await api.post("/auth/signup", formData);
    persistAuth(response.data);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("student_showcase_token");
    localStorage.removeItem("student_showcase_user");
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAdmin: user?.role === "admin"
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
