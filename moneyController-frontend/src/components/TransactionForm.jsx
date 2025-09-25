import { useState } from "react";
import { addTransaction } from "../services/api";

function TransactionForm({ onTransactionAdded }) {
  const [form, setForm] = useState({
    type: "income",
    category: "",
    amount: "",
    date: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTransaction(form);
      setForm({ type: "income", category: "", amount: "", date: "" });
      if (onTransactionAdded) onTransactionAdded(); // refresh list
    } catch (err) {
      console.error("Transaction failed", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6">
      <h2 className="text-xl font-bold mb-4">Add Transaction</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="border p-2 rounded"
          required
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border p-2 rounded"
          required
        />
      </div>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
    </form>
  );
}

export default TransactionForm;
