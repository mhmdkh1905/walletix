import { useEffect, useState } from "react";
import StatCard from "../../components/cards/statCard/StatCard.tsx";
import IncomeExpensesChart from "../../components/charts/incomeExpensesChart/IncomeExpensesChart.tsx";
import SpendingByCategory from "../../components/charts/spendingByCategory/SpendingByCategory.tsx";
import RecentTransactions from "../../components/recenttransactions/Recenttransactions.tsx";
import MonthlyBudget from "../../components/monthlyBudget/MonthlyBudget.tsx";
import styles from "./Dashboard.module.css";
import { useAuth } from "../../context/AuthContext";
import {
  getDashboardSummary,
  getUserSettings,
  type DashboardSummary,
  type UserSettings,
} from "../../services";

/* ── Icons ── */
const BalanceIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="5" width="20" height="14" rx="3" />
    <path d="M2 10h20" />
    <path d="M16 14h2" />
  </svg>
);
const IncomeIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);
const ExpensesIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
    <polyline points="16 17 22 17 22 11" />
  </svg>
);
const TxIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 16V4m0 0L3 8m4-4l4 4" />
    <path d="M17 8v12m0 0l4-4m-4 4l-4-4" />
  </svg>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [settings, setSettings] = useState<UserSettings | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    const loadData = async () => {
      const [dashboardSummary, userSettings] = await Promise.all([
        getDashboardSummary(user.id),
        getUserSettings(user.id),
      ]);
      setSummary(dashboardSummary);
      setSettings(userSettings);
    };

    void loadData();
  }, [user]);

  if (!summary) {
    return <div className={styles.page}>Loading dashboard...</div>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.heading}>Dashboard</h1>
        <p className={styles.sub}>Your financial overview this month</p>
      </div>

      {/* ── Stat cards ── */}
      <div className={styles.statsGrid}>
        <StatCard
          icon={<BalanceIcon />}
          value={`$${summary.totals.balance.toFixed(2)}`}
          label="Total Balance"
        />
        <StatCard
          icon={<IncomeIcon />}
          value={`$${summary.totals.income.toFixed(2)}`}
          label="Income"
          sub="This month"
        />
        <StatCard
          icon={<ExpensesIcon />}
          value={`$${summary.totals.expenses.toFixed(2)}`}
          label="Expenses"
          sub="This month"
        />
        <StatCard
          icon={<TxIcon />}
          value={String(summary.totals.transactionCount)}
          label="Transactions"
          sub="This month"
        />
      </div>

      {/* ── Charts row ── */}
      <div className={styles.chartsRow}>
        <div className={styles.chartLeft}>
          <IncomeExpensesChart data={summary.incomeExpensesByMonth} />
        </div>
        <div className={styles.chartRight}>
          <SpendingByCategory categories={summary.spendingByCategory} />
        </div>
      </div>

      {/* ── Bottom row ── */}
      <div className={styles.bottomRow}>
        <div className={styles.bottomLeft}>
          <RecentTransactions
            transactions={summary.recentTransactions}
            currency={settings?.currency}
          />
        </div>
        <div className={styles.bottomRight}>
          <MonthlyBudget
            spent={summary.totals.expenses}
            budget={settings?.monthlyBudget ?? 0}
            currency={settings?.currency}
          />
        </div>
      </div>
    </div>
  );
}
