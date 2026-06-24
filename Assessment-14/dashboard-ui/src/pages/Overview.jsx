import Card from "../components/Card";
import { useDashboard } from "../context/DashboardContext";

function Overview() {
  const { products, users, loading, error } = useDashboard();

  if (loading) return <h2 className="message">Loading dashboard...</h2>;
  if (error) return <h2 className="error">{error}</h2>;

  return (
    <section>
      <div className="cards">
        <Card title="Total Products" value={products.length} icon="📦" />
        <Card title="Total Users" value={users.length} icon="👥" />
        <Card title="Total Sales" value="$12,500" icon="💰" />
      </div>

      <div className="chart-box">
        <h2>Sales Overview</h2>
        <div className="chart-bars">
          <div style={{ height: "60%" }}></div>
          <div style={{ height: "80%" }}></div>
          <div style={{ height: "45%" }}></div>
          <div style={{ height: "90%" }}></div>
          <div style={{ height: "70%" }}></div>
        </div>
      </div>
    </section>
  );
}

export default Overview;