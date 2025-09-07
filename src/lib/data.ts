export type ProfileId = 'personal' | 'family' | 'business';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  tax: number;
}

export interface Budget {
  category: string;
  amount: number;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

export type ProfileData = {
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
};

export type AppData = {
  [key in ProfileId]: ProfileData;
};

export const initialData: AppData = {
  personal: {
    transactions: [
      { id: '1', date: '2024-07-15', description: 'Salary', category: 'Income', amount: 5000, type: 'income', tax: 900 },
      { id: '2', date: '2024-07-16', description: 'Groceries', category: 'Groceries', amount: 150, type: 'expense', tax: 7.5 },
      { id: '3', date: '2024-07-17', description: 'Netflix Subscription', category: 'Entertainment', amount: 15.99, type: 'expense', tax: 1.2 },
      { id: '4', date: '2024-07-18', description: 'Gas Bill', category: 'Utilities', amount: 80, type: 'expense', tax: 4 },
      { id: '5', date: '2024-07-20', description: 'Freelance Project', category: 'Income', amount: 750, type: 'income', tax: 75 },
    ],
    budgets: [
      { category: 'Groceries', amount: 400 },
      { category: 'Utilities', amount: 150 },
      { category: 'Entertainment', amount: 100 },
      { category: 'Transport', amount: 120 },
    ],
    goals: [
      { id: 'g1', name: "Daughter's Education Fund", targetAmount: 50000, currentAmount: 12500, deadline: '2030-01-01' },
      { id: 'g2', name: 'New Car', targetAmount: 25000, currentAmount: 5000, deadline: '2026-01-01' },
    ],
  },
  family: {
    transactions: [
        { id: 'f1', date: '2024-07-15', description: 'Joint Salary', category: 'Income', amount: 8000, type: 'income', tax: 1600 },
        { id: 'f2', date: '2024-07-16', description: 'Weekly Groceries', category: 'Groceries', amount: 250, type: 'expense', tax: 12.5 },
    ],
    budgets: [
        { category: 'Groceries', amount: 800 },
        { category: 'Childcare', amount: 1200 },
    ],
    goals: [
        { id: 'fg1', name: 'Family Vacation', targetAmount: 5000, currentAmount: 1500, deadline: '2025-06-01' },
    ],
  },
  business: {
    transactions: [
        { id: 'b1', date: '2024-07-10', description: 'Client Payment', category: 'Income', amount: 2500, type: 'income', tax: 0 },
        { id: 'b2', date: '2024-07-12', description: 'Office Supplies', category: 'Operating Expenses', amount: 200, type: 'expense', tax: 10 },
    ],
    budgets: [
        { category: 'Software Subscriptions', amount: 300 },
        { category: 'Marketing', amount: 500 },
    ],
    goals: [
        { id: 'bg1', name: 'Q4 Revenue Target', targetAmount: 20000, currentAmount: 8500, deadline: '2024-12-31' },
    ],
  },
};
