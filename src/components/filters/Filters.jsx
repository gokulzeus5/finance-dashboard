const Filters = ({ filter, setFilter }) => {
  const options = ["all", "food", "travel", "shopping"];

  return (
    <div className="flex gap-2">
      {options.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-3 py-1 rounded ${
            filter === f ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default Filters;