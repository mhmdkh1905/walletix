import SettingsCard from "../../cards/settingsCard/SettingsCard.tsx";
import styles from "./CurrencySection.module.css";

interface Props {
  currency: string;
  onChange: (value: string) => Promise<void> | void;
}

export default function CurrencySection({ currency, onChange }: Props) {
  return (
    <SettingsCard title="Currency" subtitle="Set your preferred currency">
      <select
        className={styles.select}
        value={currency}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="USD">US Dollar (USD)</option>
        <option value="ILS">ILS</option>
        <option value="EUR">EUR</option>
      </select>
    </SettingsCard>
  );
}
