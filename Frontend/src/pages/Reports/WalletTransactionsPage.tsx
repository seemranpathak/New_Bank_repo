import { useState } from "react";
import TransactionsTable from "../../components/payments/TransactionsTable";
import { TransactionProvider } from "../../context/TransactionContext";

export default function WalletTransactionsPage() {
  const [selectedRange, setSelectedRange] = useState("3h");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  return (
    <section className="p-8 card-theme rounded-3xl shadow border min-h-[100vh]">
      <div className="pb-6 mb-6 border-b flex items-center justify-between">
        <h3 className="text-4xl text-indigo-600 font-bold">Wallet Transactions</h3>

        <div className="flex items-center gap-4">
          {/* Date range dropdown */}
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="border rounded-xl px-4 py-2 text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="3h">Last 3 Hours</option>
            <option value="24h">Last 24 Hours</option>
            <option value="3d">Last 3 Days</option>
            <option value="7d">Last 1 Week</option>
            <option value="30d">Last 1 Month</option>
            <option value="custom">Custom</option>
          </select>

          {/* Custom date range inputs */}
          {selectedRange === "custom" && (
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                className="border rounded-lg px-3 py-2 text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <span className="text-gray-500">to</span>
              <input
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                className="border rounded-lg px-3 py-2 text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
        </div>
      </div>

      <div>
        <TransactionProvider>
          <TransactionsTable
            selectedRange={selectedRange}
            customStartDate={customStartDate}
            customEndDate={customEndDate}
          />
        </TransactionProvider>
      </div>
    </section>
  );
}
