import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import styles from "./SpendingByCategory.module.css";
import type { CategorySpendPoint } from "../../../services";

const palette = [
  "#f472b6",
  "#f97316",
  "#fb923c",
  "#34d399",
  "#60a5fa",
  "#a78bfa",
  "#06b6d4",
];

interface Props {
  categories: CategorySpendPoint[];
}

export default function SpendingByCategory({ categories }: Props) {
  const total = categories.reduce((sum, category) => sum + category.value, 0);

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Spending by Category</h2>
      <div className={styles.inner}>
        <div className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={categories}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
              >
                {categories.map((_, i) => (
                  <Cell key={i} fill={palette[i % palette.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => {
                  const amount =
                    typeof value === "number" ? value : Number(value ?? 0);
                  return [`$${amount.toFixed(2)}`, String(name)];
                }}
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: 10,
                  fontSize: 13,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className={styles.legend}>
          {categories.map((c, index) => {
            const pct = total > 0 ? Math.round((c.value / total) * 100) : 0;
            return (
              <li key={c.name} className={styles.legendItem}>
                <span
                  className={styles.dot}
                  style={{ background: palette[index % palette.length] }}
                />
                <span className={styles.catName}>{c.name}</span>
                <span className={styles.catAmt}>${c.value.toFixed(2)}</span>
                <span className={styles.catPct}>{pct}%</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
