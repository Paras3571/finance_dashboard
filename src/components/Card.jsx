function Card({ title, value, color }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow flex flex-col gap-2">
      <h3 className="text-gray-500">{title}</h3>
      <h2 className={`text-2xl font-bold ${color}`}>{value}</h2>
    </div>
  );
}

export default Card;