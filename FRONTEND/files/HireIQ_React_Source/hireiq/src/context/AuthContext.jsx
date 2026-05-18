import { createContext, useContext, useState, useEffect } from "react";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  // ===================================================
  // STATES
  // ===================================================

  const [user, setUser] = useState(null);

  const [token, setToken] = useState(
    localStorage.getItem("hireiq_token") || "",
  );

  const [loading, setLoading] = useState(true);

  // ===================================================
  // RESTORE AUTH
  // ===================================================

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("hireiq_user");

      const storedToken = localStorage.getItem("hireiq_token");

      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));

        setToken(storedToken);
      }
    } catch (error) {
      console.error("Auth Restore Error", error);

      localStorage.removeItem("hireiq_user");

      localStorage.removeItem("hireiq_token");

      localStorage.removeItem("hireiq_user_id");
    }

    setLoading(false);
  }, []);

  // ===================================================
  // LOGIN
  // ===================================================

  const login = (userData, jwt) => {
    try {
      if (!jwt) {
        throw new Error("Token missing");
      }

      // SAVE STATE

      setUser(userData);

      setToken(jwt);

      // SAVE STORAGE

      localStorage.setItem("hireiq_token", jwt);

      localStorage.setItem(
        "hireiq_user",

        JSON.stringify(userData),
      );

      // IMPORTANT

      localStorage.setItem(
        "hireiq_user_id",

        userData._id,
      );
    } catch (error) {
      console.error("Login Save Error", error);
    }
  };

  // ===================================================
  // LOGOUT
  // ===================================================

  const logout = () => {
    setUser(null);

    setToken("");

    localStorage.removeItem("hireiq_token");

    localStorage.removeItem("hireiq_user");

    localStorage.removeItem("hireiq_user_id");

    // Redirect

    window.location.href = "/login";
  };

  // ===================================================
  // VALUES
  // ===================================================

  const value = {
    user,

    token,

    loading,

    login,

    logout,

    isLoggedIn: !!token,
  };

  // ===================================================
  // PROVIDER
  // ===================================================

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

// ===================================================
// CUSTOM HOOK
// ===================================================

export const useAuth = () => {
  const context = useContext(AuthCtx);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
