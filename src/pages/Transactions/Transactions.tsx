import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import styles from "./Transactions.module.css";
import TransactionsHeader from "../../components/transactions/transactionsHeader/TransactionsHeader.tsx";
import TransactionsFilters from "../../components/transactions/transactionsFilters/TransactionsFilters.tsx";
import TransactionItem from "../../components/transactions/transactionItem/TransactionItem.tsx";
import { useAuth } from "../../context/AuthContext";
import {
  addTransaction,
  deleteTransaction,
  ensureDefaultCategories,
  getCategories,
  getUserTransactions,
  updateTransaction,
  type TransactionRecord,
} from "../../services";

export default function Transactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    title: "",
    desc: "",
    date: "",
    amount: "",
    type: "expense",
    category: "Other",
  });

  useEffect(() => {
    if (!user) {
      return;
    }

    const loadData = async () => {
      const [transactionRows, categoryRows] = await Promise.all([
        getUserTransactions(user.id),
        getCategories(user.id),
      ]);

      const fallbackCategories =
        categoryRows.length > 0 ? categoryRows : await ensureDefaultCategories();

      setTransactions(transactionRows);
      setAvailableCategories(
        fallbackCategories.map((category) => category.name),
      );
    };

    void loadData();
  }, [user]);

  const categories = useMemo(
    () => [
      "All Categories",
      ...Array.from(
        new Set([
          ...availableCategories,
          ...transactions.map((tx) => tx.category),
        ]),
      ),
    ],
    [availableCategories, transactions],
  );

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const searchValue = searchTerm.toLowerCase();
      const matchesSearch =
        tx.title.toLowerCase().includes(searchValue) ||
        tx.desc.toLowerCase().includes(searchValue) ||
        tx.date.toLowerCase().includes(searchValue);
      const matchesType = typeFilter === "all" || tx.type === typeFilter;
      const matchesCategory =
        categoryFilter === "All Categories" || tx.category === categoryFilter;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [transactions, searchTerm, typeFilter, categoryFilter]);

  const handleFieldChange = (field: string, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddTransaction = () => {
    setEditingId(null);
    setFormState({
      title: "",
      desc: "",
      date: "",
      amount: "",
      type: "expense",
      category: categories[1] ?? "Other",
    });
    setShowForm(true);
  };

  const handleEditTransaction = (transaction: TransactionRecord) => {
    setEditingId(transaction.id);
    setFormState({
      title: transaction.title,
      desc: transaction.desc,
      date: transaction.date,
      amount: String(transaction.amount),
      type: transaction.type,
      category: transaction.category,
    });
    setShowForm(true);
  };

  const handleDeleteTransaction = async (id: string) => {
    if (!window.confirm("Delete this transaction?")) {
      return;
    }

    await deleteTransaction(id);
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    if (editingId === id) {
      setShowForm(false);
      setEditingId(null);
    }
  };

  const refreshTransactions = async () => {
    if (!user) {
      return;
    }

    const rows = await getUserTransactions(user.id);
    setTransactions(rows);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    void (async () => {
      event.preventDefault();
      const amount = Number(formState.amount);
      if (
        !user ||
        !formState.title ||
        !formState.desc ||
        !formState.date ||
        Number.isNaN(amount)
      ) {
        return;
      }

      const normalizedAmount =
        formState.type === "expense" ? -Math.abs(amount) : Math.abs(amount);

      const payload = {
        title: formState.title,
        desc: formState.desc,
        date: formState.date,
        amount: normalizedAmount,
        type: formState.type as TransactionRecord["type"],
        category: formState.category,
      };

      if (editingId !== null) {
        await updateTransaction(editingId, payload);
      } else {
        await addTransaction(user.id, payload);
      }

      await refreshTransactions();
      setShowForm(false);
      setEditingId(null);
      setFormState({
        title: "",
        desc: "",
        date: "",
        amount: "",
        type: "expense",
        category: categories[1] ?? "Other",
      });
    })();
  };

  return (
    <div className={styles.page}>
      <TransactionsHeader onAdd={handleAddTransaction} />

      <TransactionsFilters
        searchTerm={searchTerm}
        typeFilter={typeFilter}
        categoryFilter={categoryFilter}
        categories={categories}
        onSearchChange={(value: string) => setSearchTerm(value)}
        onTypeChange={(value: string) => setTypeFilter(value)}
        onCategoryChange={(value: string) => setCategoryFilter(value)}
      />

      {showForm && (
        <div className={styles.formPanel}>
          <div className={styles.formHeader}>
            <div>
              <h2>
                {editingId !== null ? "Edit transaction" : "Add transaction"}
              </h2>
              <p className={styles.formSub}>
                Fill in the details below to save a transaction.
              </p>
            </div>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
            >
              Close
            </button>
          </div>

          <form className={styles.formGrid} onSubmit={handleFormSubmit}>
            <label className={styles.label} htmlFor="title">
              Title
              <input
                id="title"
                value={formState.title}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  handleFieldChange("title", event.target.value)
                }
                className={styles.input}
                placeholder="Subscription, salary, groceries..."
                required
              />
            </label>

            <label className={styles.label} htmlFor="date">
              Date
              <input
                id="date"
                type="text"
                value={formState.date}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  handleFieldChange("date", event.target.value)
                }
                className={styles.input}
                placeholder="Apr 12, 2026"
                required
              />
            </label>

            <label className={styles.label} htmlFor="desc">
              Description
              <input
                id="desc"
                value={formState.desc}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  handleFieldChange("desc", event.target.value)
                }
                className={styles.input}
                placeholder="Notes about the transaction"
                required
              />
            </label>

            <label className={styles.label} htmlFor="amount">
              Amount
              <input
                id="amount"
                type="number"
                value={formState.amount}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  handleFieldChange("amount", event.target.value)
                }
                className={styles.input}
                placeholder="0"
                required
              />
            </label>

            <label className={styles.label} htmlFor="type">
              Type
              <select
                id="type"
                value={formState.type}
                onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                  handleFieldChange("type", event.target.value)
                }
                className={styles.select}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>

            <label className={styles.label} htmlFor="category">
              Category
              <select
                id="category"
                value={formState.category}
                onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                  handleFieldChange("category", event.target.value)
                }
                className={styles.select}
              >
                {categories
                  .filter((category) => category !== "All Categories")
                  .map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
              </select>
            </label>

            <div className={styles.buttonRow}>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className={styles.submitBtn}>
                {editingId !== null ? "Save changes" : "Add transaction"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className={styles.list}>
        {filteredTransactions.map((item) => (
          <TransactionItem
            key={item.id}
            {...item}
            onEdit={() => handleEditTransaction(item)}
            onDelete={() => handleDeleteTransaction(item.id)}
          />
        ))}
      </div>
    </div>
  );
}
