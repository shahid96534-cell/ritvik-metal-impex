import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("rmi_token") || null);

  const login = (tok) => {
    setToken(tok);
    localStorage.setItem("rmi_token", tok);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("rmi_token");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
