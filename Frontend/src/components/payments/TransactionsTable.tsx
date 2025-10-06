import { useContext, useMemo } from "react";
import { TransactionContext, Transaction } from "../../context/TransactionContext";

interface TransactionsTableProps {
  selectedRange: string;
  customStartDate?: string;
  customEndDate?: string;
}

export default function TransactionsTable({
  selectedRange,
  customStartDate,
  customEndDate,
}: TransactionsTableProps) {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error("TransactionsTable must be used within a TransactionProvider");
  }

  const { transactions } = context;

  // Memoized filtered transactions
  const filteredTransactions = useMemo(() => {
    if (!transactions.length) return [];

    const now = new Date();

    if (selectedRange === "custom" && customStartDate && customEndDate) {
      const start = new Date(customStartDate);
      const end = new Date(customEndDate);

      // Optional: set end to end-of-day to include full date
      end.setHours(23, 59, 59, 999);

      return transactions.filter((tx: Transaction) => {
        const txDate = new Date(tx.tran_dt);
        return txDate >= start && txDate <= end;
      });
    }

    // Predefined ranges
    let cutoff: Date;
    switch (selectedRange) {
      case "3h":
        cutoff = new Date(now.getTime() - 3 * 60 * 60 * 1000);
        break;
      case "24h":
        cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      case "3d":
        cutoff = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
        break;
      case "7d":
        cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "30d":
        cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      default:
        return transactions;
    }

    return transactions.filter((tx: Transaction) => new Date(tx.tran_dt) >= cutoff);
  }, [transactions, selectedRange, customStartDate, customEndDate]);

  return (
    <div className="overflow-x-auto">
      {filteredTransactions.length === 0 ? (
        <p className="text-gray-500">No transactions found for this period.</p>
      ) : (
        <table className="min-w-full border w-full border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="text-center py-2">Sr No.</th>
              <th className="text-center py-2">User</th>
              <th className="text-center py-2">Type</th>
              <th className="text-center py-2">Amount</th>
              <th className="text-center py-2">Status</th>
              <th className="text-center py-2">Payment Mode</th>
              <th className="text-center py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((txn: Transaction, index: number) => (
              <tr key={txn.tran_id} className="border-b hover:bg-gray-50 cursor-pointer">
                <td className="text-center py-2">{index + 1}</td>
                <td className="text-center py-2">{txn.Users?.name || txn.user_id}</td>
                <td className="text-center py-2">{txn.tran_type}</td>
                <td className="text-center py-2">₹{txn.tran_amount}</td>
                <td className="text-center py-2">{txn.status}</td>
                <td className="text-center py-2">{txn.payment_mode}</td>
                <td className="text-center py-2">{new Date(txn.tran_dt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
