import { useState } from "react";
import Card from "../components/Card";
import Chart from "../components/Chart";
import TransactionTable from "../components/TransactionTable";
import Insights from "../components/Insights";

function Dashboard() {
  const [role, setRole] = useState("viewer");

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Role Switch */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 mb-4"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card title="Balance" value="$5000" color="text-blue-500" />
        <Card title="Income" value="$2000" color="text-green-500" />
        <Card title="Expense" value="$1500" color="text-red-500" />
      </div>

      {/* Chart */}
      <Chart />
      <TransactionTable />
      <Insights />

    </div>
  );
}

export default Dashboard;