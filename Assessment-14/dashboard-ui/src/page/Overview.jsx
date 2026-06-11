import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { useDashboard } from "../context/DashboardContext";
import Card from "../components/Card";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const Overview = () => {
  const { dashboardData, setDashboardData } = useDashboard();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const productsRes = await axiosClient.get("/products");
        const usersRes = await axiosClient.get("/users");

        setDashboardData({
          products: productsRes.data,
          users: usersRes.data,
        });
      } catch {
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <div className="cards-grid">
        <Card title="Total Products" value={dashboardData.products.length} />
        <Card title="Total Users" value={dashboardData.users.length} />
        <Card title="Revenue" value="₹45,000" />
        <Card title="Orders" value="128" />
      </div>

      <div className="chart-box">
        <h2>Sales Analytics</h2>
        <div className="chart-placeholder">Chart Placeholder</div>
      </div>
    </section>
  );
};

export default Overview;