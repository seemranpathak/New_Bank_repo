import { useContext } from "react";
import { TransactionContext, Transaction } from "../../context/TransactionContext";

export default function TransactionsTable() {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error("TransactionsTable must be used within a TransactionProvider");
  }

  const { transactions } = context;

  return (
    <div className="overflow-x-auto">
      {transactions.length === 0 ? (
        <p className="text-gray-500">No transactions found.</p>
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
              {/* <th className="text-center py-2">Reference</th> */}
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn: Transaction, index: number) => (
              <tr
                key={txn.tran_id}
                className="border-b hover:bg-gray-50 cursor-pointer"
              >
                <td className="text-center py-2">{index + 1}</td>
                <td className="text-center py-2">{txn.Users?.name || txn.user_id}</td>
                <td className="text-center py-2">{txn.tran_type}</td>
                <td className="text-center py-2">₹{txn.tran_amount}</td>
                <td className="text-center py-2">{txn.status}</td>
                <td className="text-center py-2">{txn.payment_mode}</td>
                <td className="text-center py-2">{new Date(txn.tran_dt).toLocaleString()}</td>
                {/* <td className="text-center py-2">{txn.tran_reference}</td> */}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
