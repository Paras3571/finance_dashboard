import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function PieChartComponent({ data }) {
  const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#f59e0b"];

  const categoryData = Object.values(
    data.reduce((acc, curr) => {
      if (curr.type === "expense") {
        acc[curr.category] = acc[curr.category] || {
          name: curr.category,
          value: 0,
        };
        acc[curr.category].value += Number(curr.amount);
      }
      return acc;
    }, {})
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow mt-6">
      <h3 className="mb-4 font-semibold">Spending Breakdown</h3>

      <PieChart width={400} height={300}>
        <Pie
          data={categoryData}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
        >
          {categoryData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default PieChartComponent;