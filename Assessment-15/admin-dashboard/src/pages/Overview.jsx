import React, { useContext } from 'react';
import Card from '../components/Card';
import { DashboardContext } from '../context/DashboardContext';

const Overview = () => {
  const { products, users } = useContext(DashboardContext);

  return (
    <div className="overview">
      <h2>Overview</h2>
      <div className="cards-container">
        <Card title="Total Products" value={products.length} />
        <Card title="Total Users" value={users.length} />
        <Card title="Revenue" value="$0" />
        <Card title="Orders" value="0" />
      </div>
    </div>
  );
};

export default Overview;
