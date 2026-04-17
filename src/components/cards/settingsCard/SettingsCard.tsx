import styles from "./SettingsCard.module.css";

interface Props {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export default function SettingsCard({
  title,
  subtitle,
  children,
  icon,
}: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {icon && <div className={styles.icon}>{icon}</div>}

        <div>
          <p className={styles.title}>{title}</p>
          {subtitle && <p className={styles.sub}>{subtitle}</p>}
        </div>
      </div>

      <div className={styles.content}>{children}</div>
    </div>
  );
}