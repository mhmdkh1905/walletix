import styles from "./TransactionsHeader.module.css";

interface Props {
  onAdd: () => void;
}

export default function TransactionsHeader({ onAdd }: Props) {
  return (
    <div className={styles.header}>
      <div>
        <h1 className={styles.title}>Transactions</h1>
        <p className={styles.sub}>Manage your income and expenses</p>
      </div>

      <button type="button" className={styles.addBtn} onClick={onAdd}>
        + Add Transaction
      </button>
    </div>
  );
}
