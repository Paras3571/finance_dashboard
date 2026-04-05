import { useState } from "react";
import Card from "../components/Card";
import Chart from "../components/Chart";
import TransactionTable from "../components/TransactionTable";
import Insights from "../components/Insights";
import AddTransaction from "../components/AddTransaction";
import PieChartComponent from "../components/PieChartComponent";

function Dashboard() {
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(false);

  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-04-01", amount: 500, category: "Salary", type: "income" },
    { id: 2, date: "2026-04-02", amount: 200, category: "Food", type: "expense" },
  ]);

  const [showForm, setShowForm] = useState(false);

  const addTransaction = (newTransaction) => {
    setTransactions([
      ...transactions,
      { ...newTransaction, id: Date.now() },
    ]);
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="p-6 min-h-screen bg-gray-100 dark:bg-gray-900">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold dark:text-white">Finance Dashboard</h1>

          <div className="flex gap-3 items-center">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border px-3 py-2 rounded-lg shadow-sm"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-2 rounded bg-black text-white dark:bg-white dark:text-black"
            >
              {darkMode ? "Light" : "Dark"}
            </button>
          </div>
        </div>

        {role === "admin" && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600"
          >
            + Add Transaction
          </button>
        )}

        {showForm && <AddTransaction onAdd={addTransaction} />}

        <div className="grid md:grid-cols-3 grid-cols-1 gap-6">
          <Card title="Balance" value={`$${income - expense}`} color="text-blue-500" />
          <Card title="Income" value={`$${income}`} color="text-green-500" />
          <Card title="Expense" value={`$${expense}`} color="text-red-500" />
        </div>

        <Chart data={transactions} />

        <PieChartComponent data={transactions} />

        <TransactionTable data={transactions} role={role} />

        <Insights />

      </div>
    </div>
  );
}

export default Dashboard;