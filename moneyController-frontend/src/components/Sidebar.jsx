import { Link } from "react-router-dom";
import { FaWallet, FaChartPie, FaSignOutAlt } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-8">MoneyController</h2>
      <nav className="space-y-4">
        <Link to="/" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
          <FaWallet /> Dashboard
        </Link>
        <Link to="/reports" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
          <FaChartPie /> Reports
        </Link>
        <Link to="/logout" className="flex items-center gap-2 text-gray-700 hover:text-red-600">
          <FaSignOutAlt /> Logout
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;
