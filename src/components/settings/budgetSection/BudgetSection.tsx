import SettingsCard from "../../cards/settingsCard/SettingsCard.tsx";
import styles from "./BudgetSection.module.css";
import { useState } from "react";

interface Props {
  value: number;
  onSave: (value: number) => Promise<void> | void;
}

export default function BudgetSection({ value, onSave }: Props) {
  const [budgetValue, setBudgetValue] = useState(String(value));

  return (
    <SettingsCard
      title="Monthly Budget"
      subtitle="Set a spending limit to stay on track"
    >
      <div className={styles.row}>
        <input
          className={styles.input}
          value={budgetValue}
          onChange={(event) => setBudgetValue(event.target.value)}
        />
        <button
          className={styles.btn}
          onClick={() => onSave(Number(budgetValue || 0))}
        >
          Save
        </button>
      </div>
    </SettingsCard>
  );
}
