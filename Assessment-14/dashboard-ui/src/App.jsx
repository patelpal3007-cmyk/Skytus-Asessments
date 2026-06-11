import { Navigate, Route, Routes } from "react-router-dom";

import DashboardLayout from "./page/DashboardLayout";
import Overview from "./page/Overview";
import Products from "./page/Products";
import Users from "./page/Users";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/overview" />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="overview" element={<Overview />} />
        <Route path="products" element={<Products />} />
        <Route path="users" element={<Users />} />
      </Route>
    </Routes>
  );
};

export default App;