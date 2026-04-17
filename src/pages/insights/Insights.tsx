import { useEffect, useState } from "react";
import styles from "./Insights.module.css";
import InsightCard from "../../components/cards/insightCard/InsightCard.tsx";
import CategoryBreakdown from "../../components/insights/categoryBreakdown/CategoryBreakdown.tsx";
import { useAuth } from "../../context/AuthContext";
import { getDashboardSummary, type DashboardSummary } from "../../services";

export default function Insights() {
  const { user } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    void getDashboardSummary(user.id).then(setSummary);
  }, [user]);

  if (!summary) {
    return <div className={styles.page}>Loading insights...</div>;
  }

  const topCategory = summary.spendingByCategory[0];
  const savingsRate =
    summary.totals.income > 0
      ? Math.round(
          ((summary.totals.income - summary.totals.expenses) /
            summary.totals.income) *
            100,
        )
      : 0;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Insights</h1>
        <p className={styles.sub}>Smart analysis of your spending habits</p>
      </div>

      {/* Top Cards */}
      <div className={styles.cards}>
        <InsightCard
          title="Great Saving Trend"
          description={`You have ${summary.totals.transactionCount} tracked transactions and ${summary.spendingByCategory.length} active spending categories.`}
          variant="green"
        />

        <InsightCard
          title={`Top Category: ${topCategory?.name ?? "No data yet"}`}
          description={
            topCategory
              ? `${topCategory.name} is your highest expense category at $${topCategory.value.toFixed(2)}.`
              : "Add some expenses to see category insights."
          }
          variant="purple"
        />

        <InsightCard
          title="Healthy Savings"
          description={`Your current savings rate is ${savingsRate}%.`}
          variant="green"
        />
      </div>

      {/* Chart */}
      <CategoryBreakdown data={summary.spendingByCategory} />
    </div>
  );
}
