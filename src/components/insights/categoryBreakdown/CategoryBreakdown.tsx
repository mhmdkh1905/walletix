import styles from "./CategoryBreakdown.module.css";
import type { CategorySpendPoint } from "../../../services";

const colors = [
  "#ec4899",
  "#ef4444",
  "#f97316",
  "#22c55e",
  "#3b82f6",
  "#a855f7",
  "#06b6d4",
];

interface Props {
  data: CategorySpendPoint[];
}

export default function CategoryBreakdown({ data }: Props) {
  const maxValue = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Category Breakdown</h3>

      <div className={styles.chart}>
        {data.map((item, index) => (
          <div key={item.name} className={styles.row}>
            <span className={styles.label}>{item.name}</span>

            <div className={styles.barWrapper}>
              <div
                className={styles.bar}
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                  background: colors[index % colors.length],
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
