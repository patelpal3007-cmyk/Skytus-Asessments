import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const isTokenExpired = (jwtToken) => {
    try {
      const decoded = jwtDecode(jwtToken);
      const currentTime = Date.now() / 1000;
      return decoded.exp < currentTime;
    } catch {
      return true;
    }
  };

  const login = async (username, password) => {
    const response = await axiosClient.post(
      import.meta.env.VITE_LOGIN_ENDPOINT,
      {
        username,
        password,
      }
    );

    const receivedToken = response.data.accessToken || response.data.token;

    if (!receivedToken) {
      throw new Error("Token not received");
    }

    localStorage.setItem("token", receivedToken);
    localStorage.setItem("user", JSON.stringify(response.data));

    setToken(receivedToken);
    setUser(response.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  const isAuthenticated = token && !isTokenExpired(token);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);