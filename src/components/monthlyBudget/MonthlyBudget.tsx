import styles from "./MonthlyBudget.module.css";

interface Props {
  spent: number;
  budget: number;
  currency?: string;
}

export default function MonthlyBudget({
  spent,
  budget,
  currency = "USD",
}: Props) {
  const remaining = budget - spent;
  const pct = budget > 0 ? Math.round((spent / budget) * 100) : 0;
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  });

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Monthly Budget</h2>

      <div className={styles.amountRow}>
        <span className={styles.spent}>{formatter.format(spent)}</span>
        <span className={styles.total}> / {formatter.format(budget)}</span>
      </div>

      <div className={styles.trackWrap}>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${pct}%` }} />
        </div>
        <span className={styles.pct}>{pct}%</span>
      </div>

      <p className={styles.remaining}>
        {formatter.format(remaining)} remaining this month
      </p>
    </div>
  );
}
