import SettingsCard from "../../cards/settingsCard/SettingsCard.tsx";
import styles from "./AppearanceSection.module.css";

interface Props {
  darkMode: boolean;
  onToggle: (value: boolean) => Promise<void> | void;
}

export default function AppearanceSection({ darkMode, onToggle }: Props) {
  return (
    <SettingsCard title="Appearance" subtitle="Customize the look and feel">
      <div className={styles.row}>
        <div>
          <p className={styles.label}>Dark Mode</p>
          <p className={styles.sub}>Toggle between light and dark themes</p>
        </div>

        <input
          type="checkbox"
          checked={darkMode}
          onChange={(event) => onToggle(event.target.checked)}
        />
      </div>
    </SettingsCard>
  );
}
