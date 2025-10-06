import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "../supabase"; // Adjust path if needed

export interface Transaction {
  tran_id: number;
  user_id: number;
  tran_dt: string;
  tran_type: string;
  tran_amount: number;
  tran_reference: string;
  status: string;
  payment_mode: string;
  billing_name: string;
  billing_address: string;
  billing_email: string;
  billing_phone: number;
  ip_address: string;
  Users?: { name: string }; // Added for joined user name
}

interface TransactionContextType {
  transactions: Transaction[];
  fetchTransactions: () => Promise<void>;
}

const TransactionContext = createContext<TransactionContextType | undefined>(
  undefined
);

export const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from("Transactions")
        .select(`
          *,
          Users!inner(name)
        `)
        .order("tran_dt", { ascending: false }); // latest first

      if (error) throw error;
      setTransactions(data || []);
    } catch (err) {
      console.error("❌ Failed to fetch transactions:", err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <TransactionContext.Provider value={{ transactions, fetchTransactions }}>
      {children}
    </TransactionContext.Provider>
  );
};

export { TransactionContext };
