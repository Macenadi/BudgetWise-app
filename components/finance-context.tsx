'use client';

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { initialTransactions } from '@/lib/data';
import { Transaction } from '@/lib/types';
import { calculateSummary, getCategoryTotals, sortTransactionsByDate } from '@/lib/utils';

interface FinanceContextValue {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);
const STORAGE_KEY = 'budgetwise-transactions';

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Transaction[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTransactions(parsed);
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const value = useMemo(
    () => ({
      transactions,
      addTransaction: (transaction: Omit<Transaction, 'id'>) => {
        setTransactions((current) => [
          {
            ...transaction,
            id: crypto.randomUUID(),
          },
          ...current,
        ]);
      },
    }),
    [transactions],
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used inside FinanceProvider');
  }

  const sortedTransactions = sortTransactionsByDate(context.transactions);

  return {
    ...context,
    sortedTransactions,
    summary: calculateSummary(context.transactions),
    categoryTotals: getCategoryTotals(context.transactions),
  };
}
