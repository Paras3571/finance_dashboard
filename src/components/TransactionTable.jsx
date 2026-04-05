import { useState } from "react";

function TransactionTable() {
  const [search, setSearch] = useState("");

  const data = [
    { id: 1, date: "2026-04-01", amount: 500, category: "Salary", type: "income" },
    { id: 2, date: "2026-04-02", amount: 200, category: "Food", type: "expense" },
    { id: 3, date: "2026-04-03", amount: 300, category: "Travel", type: "expense" },
  ];

  const filtered = data.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-4 rounded-2xl shadow mt-6">
      <h3 className="font-semibold mb-3">Transactions</h3>

      <input
        type="text"
        placeholder="Search category..."
        className="border p-2 mb-3 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full text-left">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.amount}</td>
              <td>{t.category}</td>
              <td className={t.type === "income" ? "text-green-500" : "text-red-500"}>
                {t.type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;