import { useState } from "react";
import Sidebar from "../components/Sidebar";
import SummaryCards from "../components/SummaryCards";
import TransactionList from "../components/TransactionList";
import TransactionForm from "../components/TransactionForm";

function Dashboard() {
  const [refreshFlag, setRefreshFlag] = useState(false);

  const handleTransactionAdded = () => {
    setRefreshFlag((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-6">
        <TransactionForm onTransactionAdded={handleTransactionAdded} />
        <SummaryCards refreshFlag={refreshFlag} />
        <TransactionList refreshFlag={refreshFlag} />
      </main>
    </div>
  );
}

export default Dashboard;
