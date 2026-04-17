import { getUserTransactions } from "./transactionService";
import type {
  CategorySpendPoint,
  DashboardSummary,
  MonthlyChartPoint,
  TransactionRecord,
} from "./types";

function getMonthLabel(dateValue: string) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleString("en-US", { month: "short" });
}

function buildMonthlySeries(transactions: TransactionRecord[]) {
  const byMonth = new Map<string, MonthlyChartPoint>();

  transactions.forEach((transaction) => {
    const month = getMonthLabel(transaction.date);
    const current = byMonth.get(month) ?? { month, income: 0, expenses: 0 };

    if (transaction.type === "income") {
      current.income += transaction.amount;
    } else {
      current.expenses += Math.abs(transaction.amount);
    }

    byMonth.set(month, current);
  });

  return Array.from(byMonth.values());
}

function buildCategorySpend(transactions: TransactionRecord[]) {
  const byCategory = new Map<string, number>();

  transactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      const current = byCategory.get(transaction.category) ?? 0;
      byCategory.set(transaction.category, current + Math.abs(transaction.amount));
    });

  return Array.from(byCategory.entries())
    .map(
      ([name, value]) =>
        ({
          name,
          value,
        }) satisfies CategorySpendPoint,
    )
    .sort((left, right) => right.value - left.value);
}

export async function getDashboardSummary(
  userId: string,
): Promise<DashboardSummary> {
  const transactions = await getUserTransactions(userId);

  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0);

  return {
    totals: {
      balance: income - expenses,
      income,
      expenses,
      transactionCount: transactions.length,
    },
    recentTransactions: transactions.slice(0, 5),
    incomeExpensesByMonth: buildMonthlySeries(transactions),
    spendingByCategory: buildCategorySpend(transactions),
  };
}
