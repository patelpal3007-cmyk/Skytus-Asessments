import { createContext, useState, useContext } from "react";

// 1. Create the Context object
const AuthContext = createContext();

// 2. Create a Provider component to wrap our app
export const AuthProvider = ({ children }) => {
  // State to track if the user is authenticated (defaults to false)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // State to hold user data (optional, but good practice)
  const [user, setUser] = useState(null);

  // 3. Login function
  const login = async (username, password) => {
    try {
      // Accessing the environment variable for the API endpoint
      const apiUrl = import.meta.env.VITE_AUTH_API_ENDPOINT;
      
      // Simulating an API call for demonstration purposes
      console.log(`Connecting to: ${apiUrl}`);
      
      // In a real app, you would fetch(apiUrl, { method: 'POST', body: ... })
      // Here, we'll just simulate a successful login
      if (username && password) {
        setIsAuthenticated(true);
        setUser({ name: username });
        return true; // Login success
      }
      return false;
    } catch (error) {
      console.error("Login failed", error);
      return false;
    }
  };

  // 4. Logout function
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  // 5. Provide the state and functions to the rest of the app
  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 6. Custom hook for easy access to context
export const useAuth = () => {
  return useContext(AuthContext);
};