export type TransactionType = "income" | "expense";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface UserSettings {
  id?: string;
  userId: string;
  monthlyBudget: number;
  currency: string;
  darkMode: boolean;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface TransactionInput {
  title: string;
  desc: string;
  date: string;
  amount: number;
  type: TransactionType;
  category: string;
}

export interface TransactionRecord extends TransactionInput {
  id: string;
  userId: string;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface CategoryRecord {
  id: string;
  userId: string | null;
  name: string;
  type?: TransactionType | null;
  color?: string | null;
  icon?: string | null;
  createdAt?: string | null;
}

export interface DashboardTotals {
  balance: number;
  income: number;
  expenses: number;
  transactionCount: number;
}

export interface MonthlyChartPoint {
  month: string;
  income: number;
  expenses: number;
}

export interface CategorySpendPoint {
  name: string;
  value: number;
}

export interface DashboardSummary {
  totals: DashboardTotals;
  recentTransactions: TransactionRecord[];
  incomeExpensesByMonth: MonthlyChartPoint[];
  spendingByCategory: CategorySpendPoint[];
}
