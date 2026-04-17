import styles from "./TransactionItem.module.css";

interface Props {
  title: string;
  desc: string;
  date: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TransactionItem({
  title,
  desc,
  date,
  amount,
  type,
  category,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className={styles.item}>
      <div className={styles.left}>
        <div className={styles.icon}></div>

        <div>
          <p className={styles.title}>
            {title}
            <span className={styles.badge}>{type}</span>
          </p>

          <p className={styles.sub}>
            {date} • {desc}
          </p>
          <p className={styles.category}>{category}</p>
        </div>
      </div>

      <div className={styles.right}>
        <div
          className={`${styles.amount} ${
            type === "income" ? styles.income : styles.expense
          }`}
        >
          {type === "income" ? "+" : "-"}${Math.abs(amount)}
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.actionBtn} ${styles.editBtn}`}
            onClick={onEdit}
          >
            Edit
          </button>
          <button
            type="button"
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            onClick={onDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
