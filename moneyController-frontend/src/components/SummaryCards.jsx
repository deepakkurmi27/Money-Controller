import { useEffect, useState } from "react";
import { getTransactions } from "../services/api";

function SummaryCards({ refreshFlag }) {
  const [summary, setSummary] = useState({ income: 0, expense: 0 });

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getTransactions();
        const income = res.data
          .filter((tx) => tx.type === "income")
          .reduce((sum, tx) => sum + tx.amount, 0);
        const expense = res.data
          .filter((tx) => tx.type === "expense")
          .reduce((sum, tx) => sum + tx.amount, 0);
        setSummary({ income, expense });
      } catch (err) {
        console.error("Failed to fetch summary", err);
      }
    }
    fetchData();
  }, [refreshFlag]); // re-fetch when refreshFlag changes

  const balance = summary.income - summary.expense;

  const cards = [
    { label: "Total Income", value: `₹${summary.income}`, bg: "bg-green-100", text: "text-green-700" },
    { label: "Total Expenses", value: `₹${summary.expense}`, bg: "bg-red-100", text: "text-red-700" },
    { label: "Balance", value: `₹${balance}`, bg: "bg-blue-100", text: "text-blue-700" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {cards.map((item, idx) => (
        <div key={idx} className={`p-4 rounded shadow ${item.bg} ${item.text}`}>
          <h3 className="text-lg font-semibold">{item.label}</h3>
          <p className="text-2xl font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
