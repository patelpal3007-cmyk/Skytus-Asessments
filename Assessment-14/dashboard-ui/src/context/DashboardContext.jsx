import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const productRes = await API.get("/products?limit=8");
      const userRes = await API.get("/users?limit=8");

      setProducts(productRes.data.products);
      setUsers(userRes.data.users);
    } catch (err) {
      setError("Something went wrong while fetching dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <DashboardContext.Provider
      value={{ products, users, loading, error, fetchDashboardData }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);