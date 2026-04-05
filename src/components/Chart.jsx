import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function Chart({ data }) {
  const monthlyData = Object.values(
    data.reduce((acc, curr) => {
      const month = new Date(curr.date).toLocaleString("default", {
        month: "short",
      });

      acc[month] = acc[month] || { name: month, value: 0 };

      if (curr.type === "income") {
        acc[month].value += Number(curr.amount);
      } else {
        acc[month].value -= Number(curr.amount);
      }

      return acc;
    }, {})
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow mt-6">
      <h3 className="mb-4 font-semibold">Monthly Balance Trend</h3>

      {monthlyData.length === 0 ? (
        <p className="text-gray-500">No data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#4f46e5" />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default Chart;