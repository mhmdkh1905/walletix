import styles from "./StatCard.module.css";

interface Props {
  icon: React.ReactNode;
  value: string;
  label: string;
  sub?: string;
  badge?: string;
}

export default function StatCard({ icon, value, label, sub, badge }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.icon}>{icon}</span>
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>
      <p className={styles.value}>{value}</p>
      <p className={styles.label}>{label}</p>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  );
}
