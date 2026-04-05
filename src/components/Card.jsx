function Card({ title, value, color }) {
  const isNegative = value.includes("-");

  return (
    <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition duration-300 flex flex-col gap-2">
      
      <h3 className="text-gray-500">{title}</h3>

      <h2
        className={`text-2xl font-bold tracking-wide ${
          isNegative ? "text-red-500" : color
        }`}
      >
        {value}
      </h2>

      {isNegative && (
        <p className="text-sm text-red-500">Overspending ⚠️</p>
      )}

    </div>
  );
}

export default Card;