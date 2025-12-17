const StatCard = ({ title, value }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-xl md:text-2xl font-bold mt-2 break-words">{value}</h2>
    </div>
  );
};

export default StatCard;
