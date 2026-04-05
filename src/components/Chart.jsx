import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 800 },
  { name: "Mar", value: 600 },
  { name: "Apr", value: 1000 },
];

function Chart() {
  return (
    <div className="bg-white p-4 rounded-2xl shadow mt-6">
      <h3 className="mb-3 font-semibold">Monthly Trend</h3>
      <LineChart width={500} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#4f46e5" />
      </LineChart>
    </div>
  );
}

export default Chart;