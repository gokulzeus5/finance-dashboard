import { useState } from "react";

const TransactionForm = ({ setTransactions }) => {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.amount || !form.category) return;

    const newTx = {
      ...form,
      id: Date.now(),
      amount: Number(form.amount),
    };

    setTransactions((prev) => [...prev, newTx]);

    setForm({ title: "", amount: "", category: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-2">
      <input
        placeholder="Title"
        className="w-full border p-2"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        type="number"
        placeholder="Amount"
        className="w-full border p-2"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <input
        placeholder="Category"
        className="w-full border p-2"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <button className="bg-blue-500 text-white px-3 py-1 rounded">
        Add
      </button>
    </form>
  );
};

export default TransactionForm;