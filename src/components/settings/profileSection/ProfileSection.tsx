import SettingsCard from "../../cards/settingsCard/SettingsCard.tsx";
import styles from "./ProfileSection.module.css";

interface Props {
  fullName: string;
  email: string;
}

export default function ProfileSection({ fullName, email }: Props) {
  return (
    <SettingsCard title="Profile" subtitle="Your account information">
      <div className={styles.row}>
        <span>Name</span>
        <span>{fullName}</span>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.row}>
        <span>Email</span>
        <span>{email}</span>
      </div>
    </SettingsCard>
  );
}
