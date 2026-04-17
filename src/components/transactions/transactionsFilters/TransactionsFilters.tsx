import styles from "./TransactionsFilters.module.css";

interface Props {
  searchTerm: string;
  typeFilter: string;
  categoryFilter: string;
  categories: string[];
  onSearchChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export default function TransactionsFilters({
  searchTerm,
  typeFilter,
  categoryFilter,
  categories,
  onSearchChange,
  onTypeChange,
  onCategoryChange,
}: Props) {
  return (
    <div className={styles.filters}>
      <input
        placeholder="Search transactions..."
        className={styles.search}
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        className={styles.select}
        value={typeFilter}
        onChange={(event) => onTypeChange(event.target.value)}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        className={styles.select}
        value={categoryFilter}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}
