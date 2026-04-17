import styles from "./SignOutSection.module.css";

interface Props {
  onSignOut: () => Promise<void> | void;
}

export default function SignOutSection({ onSignOut }: Props) {
  return (
    <div className={styles.card}>
      <div>
        <p className={styles.title}>Sign Out</p>
        <p className={styles.sub}>Sign out of your account</p>
      </div>

      <button className={styles.btn} onClick={() => onSignOut()}>
        Sign Out
      </button>
    </div>
  );
}
