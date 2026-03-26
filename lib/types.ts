export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Housing'
  | 'Food'
  | 'Transport'
  | 'Salary'
  | 'Shopping'
  | 'Health'
  | 'Entertainment'
  | 'Utilities'
  | 'Other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
  note?: string;
}

export interface Summary {
  balance: number;
  income: number;
  expenses: number;
}
