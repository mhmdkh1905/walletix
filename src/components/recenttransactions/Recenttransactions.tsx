import { Link } from "react-router-dom";
import styles from "./RecentTransactions.module.css";
import type { TransactionRecord } from "../../services";

const iconMap: Record<string, { bg: string; color: string; char: string }> = {
  Education: { bg: "#ede9fe", color: "#7c3aed", char: "E" },
  "Food & Drinks": { bg: "#fef3c7", color: "#d97706", char: "F" },
  Shopping: { bg: "#fce7f3", color: "#db2777", char: "S" },
  Health: { bg: "#dcfce7", color: "#16a34a", char: "H" },
  Freelance: { bg: "#ede9fe", color: "#7c3aed", char: "Fr" },
};

interface Props {
  transactions: TransactionRecord[];
  currency?: string;
}

export default function Recenttransactions({
  transactions,
  currency = "USD",
}: Props) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  });

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>Recent Transactions</h2>
        <Link to="/transactions" className={styles.viewAll}>
          View all →
        </Link>
      </div>
      <ul className={styles.list}>
        {transactions.map((tx) => {
          const ic = iconMap[tx.category] ?? {
            bg: "#f3f4f6",
            color: "#6b7280",
            char: "?",
          };
          return (
            <li key={tx.id} className={styles.item}>
              <span
                className={styles.avatar}
                style={{ background: ic.bg, color: ic.color }}
              >
                {ic.char}
              </span>
              <span className={styles.info}>
                <span className={styles.catName}>{tx.category}</span>
                <span className={styles.date}>{tx.date}</span>
              </span>
              <span
                className={styles.amount}
                style={{ color: tx.type === "income" ? "#059669" : "#111827" }}
              >
                {tx.type === "income" ? "+" : ""}
                {formatter.format(Math.abs(tx.amount))}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
