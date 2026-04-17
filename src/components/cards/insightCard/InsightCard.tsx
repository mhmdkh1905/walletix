import styles from "./InsightCard.module.css";

interface Props {
  title: string;
  description: string;
  variant?: "green" | "purple";
}

export default function InsightCard({
  title,
  description,
  variant = "green",
}: Props) {
  return (
    <div className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.icon}></div>

      <div>
        <p className={styles.title}>{title}</p>
        <p className={styles.desc}>{description}</p>
      </div>
    </div>
  );
}
