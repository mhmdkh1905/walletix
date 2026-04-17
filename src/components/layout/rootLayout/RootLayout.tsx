import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import styles from "./RootLayout.module.css";

export default function RootLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
