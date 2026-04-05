const TransactionItem = ({ tx, role, setTransactions }) => {
  const handleDelete = () => {
    setTransactions((prev) => prev.filter((t) => t.id !== tx.id));
  };

  return (
    <div className="flex justify-between border-b py-2">
      <div>
        <p className="font-semibold">{tx.title}</p>
        <p className="text-sm text-gray-500">{tx.category}</p>
      </div>

      <div className="flex gap-3 items-center">
        <span>₹{tx.amount}</span>

        {role === "admin" && (
          <button onClick={handleDelete} className="text-red-500">
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionItem;