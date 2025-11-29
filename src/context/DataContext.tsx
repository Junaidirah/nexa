import React, { createContext, useContext, useState, useEffect } from 'react';

export type TransactionType = 'expense' | 'income' | 'transfer';

export interface Transaction {
  id: number;
  category: string;
  name: string;
  date: string; // ISO string
  amount: number;
  type: TransactionType;
  walletId: number;
  toWalletId?: number; // For transfers
  note?: string;
}

export interface Wallet {
  id: number;
  name: string;
  balance: number;
  type: 'bank' | 'ewallet' | 'cash';
  color: string;
}

export interface Goal {
  id: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string; // ISO string
  icon: string;
}

interface DataContextType {
  wallets: Wallet[];
  transactions: Transaction[];
  goals: Goal[];
  addWallet: (wallet: Omit<Wallet, 'id'>) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  updateGoal: (id: number, updates: Partial<Goal>) => void;
  getTotalBalance: () => number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initial Data
  const initialWallets: Wallet[] = [
    { id: 1, name: "BCA", balance: 8500000, type: "bank", color: "#0066CC" },
    { id: 2, name: "GoPay", balance: 4250000, type: "ewallet", color: "#00AA13" },
    { id: 3, name: "Cash", balance: 2250000, type: "cash", color: "#8B5CF6" },
  ];

  const initialTransactions: Transaction[] = [
    { id: 1, category: "food", name: "Makan Siang", date: new Date().toISOString(), amount: 45000, type: "expense", walletId: 3 },
    { id: 2, category: "coffee", name: "Kopi Pagi", date: new Date().toISOString(), amount: 25000, type: "expense", walletId: 2 },
  ];

  const initialGoals: Goal[] = [
    { id: 1, name: "Liburan ke Bali", targetAmount: 10000000, currentAmount: 6500000, deadline: new Date(2025, 11, 31).toISOString(), icon: "🏖️" },
    { id: 2, name: "Dana Darurat", targetAmount: 30000000, currentAmount: 15000000, deadline: new Date(2026, 5, 30).toISOString(), icon: "🛡️" },
  ];

  // State with LocalStorage
  const [wallets, setWallets] = useState<Wallet[]>(() => {
    const saved = localStorage.getItem('wallets');
    return saved ? JSON.parse(saved) : initialWallets;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('goals');
    return saved ? JSON.parse(saved) : initialGoals;
  });

  // Persist to LocalStorage
  useEffect(() => {
    localStorage.setItem('wallets', JSON.stringify(wallets));
  }, [wallets]);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  // Actions
  const addWallet = (wallet: Omit<Wallet, 'id'>) => {
    const newWallet = { ...wallet, id: Date.now() };
    setWallets([...wallets, newWallet]);
  };

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: Date.now() };
    setTransactions([newTransaction, ...transactions]);

    // Update Wallet Balance
    setWallets(prevWallets => prevWallets.map(w => {
      if (transaction.type === 'expense' && w.id === transaction.walletId) {
        return { ...w, balance: w.balance - transaction.amount };
      }
      if (transaction.type === 'income' && w.id === transaction.walletId) {
        return { ...w, balance: w.balance + transaction.amount };
      }
      if (transaction.type === 'transfer') {
        if (w.id === transaction.walletId) {
          return { ...w, balance: w.balance - transaction.amount };
        }
        if (w.id === transaction.toWalletId) {
          return { ...w, balance: w.balance + transaction.amount };
        }
      }
      return w;
    }));
  };

  const addGoal = (goal: Omit<Goal, 'id'>) => {
    const newGoal = { ...goal, id: Date.now() };
    setGoals([...goals, newGoal]);
  };

  const updateGoal = (id: number, updates: Partial<Goal>) => {
    setGoals(prevGoals => prevGoals.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const getTotalBalance = () => {
    return wallets.reduce((sum, w) => sum + w.balance, 0);
  };

  return (
    <DataContext.Provider value={{ 
      wallets, 
      transactions, 
      goals, 
      addWallet, 
      addTransaction, 
      addGoal, 
      updateGoal,
      getTotalBalance
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
