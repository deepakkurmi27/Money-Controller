import { useEffect, useState } from "react";
import { getTransactions } from "../services/api";

function TransactionList({ refreshFlag }) {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getTransactions();
        setTransactions(res.data);
      } catch (err) {
        console.error("Error fetching transactions:", err);
      }
    }
    fetchData();
  }, [refreshFlag]); // re-fetch when refreshFlag changes

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
      <table className="w-full table-auto">
        <thead>
          <tr className="text-left text-gray-600 border-b">
            <th className="pb-2">Date</th>
            <th className="pb-2">Category</th>
            <th className="pb-2">Type</th>
            <th className="pb-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? (
            transactions.map((tx) => (
              <tr key={tx.id} className="border-b text-gray-700">
                <td className="py-2">{tx.date}</td>
                <td>{tx.category}</td>
                <td className={tx.type === "income" ? "text-green-600" : "text-red-600"}>
                  {tx.type}
                </td>
                <td>₹{tx.amount}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center py-4 text-gray-500">
                No transactions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
