import { useEffect, useState } from "react";
import styles from "./Settings.module.css";

import ProfileSection from "../../components/settings/profileSection/ProfileSection.tsx";
import AppearanceSection from "../../components/settings/appearanceSection/AppearanceSection.tsx";
import CurrencySection from "../../components/settings/currencySection/CurrencySection.tsx";
import BudgetSection from "../../components/settings/budgetSection/BudgetSection.tsx";
import SignOutSection from "../../components/settings/signOutSection/SignOutSection.tsx";
import { useAuth } from "../../context/AuthContext";
import { logoutUser, getUserSettings, upsertUserSettings } from "../../services";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    monthlyBudget: 1000,
    currency: "USD",
    darkMode: false,
  });

  useEffect(() => {
    if (!user) {
      return;
    }

    void getUserSettings(user.id).then((nextSettings) => {
      if (!nextSettings) {
        return;
      }

      setSettings({
        monthlyBudget: nextSettings.monthlyBudget,
        currency: nextSettings.currency,
        darkMode: nextSettings.darkMode,
      });
    });
  }, [user]);

  const saveSettings = async (
    updates: Partial<{
      monthlyBudget: number;
      currency: string;
      darkMode: boolean;
    }>,
  ) => {
    if (!user) {
      return;
    }

    const nextSettings = await upsertUserSettings(user.id, updates);
    setSettings({
      monthlyBudget: nextSettings.monthlyBudget,
      currency: nextSettings.currency,
      darkMode: nextSettings.darkMode,
    });
  };

  return (
    <div className={styles.page}>
      <div>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.sub}>Manage your preferences</p>
      </div>

      <div className={styles.sections}>
        <ProfileSection
          fullName={user?.fullName ?? ""}
          email={user?.email ?? ""}
        />
        <AppearanceSection
          darkMode={settings.darkMode}
          onToggle={(darkMode) => saveSettings({ darkMode })}
        />
        <CurrencySection
          currency={settings.currency}
          onChange={(currency) => saveSettings({ currency })}
        />
        <BudgetSection
          value={settings.monthlyBudget}
          onSave={(monthlyBudget) => saveSettings({ monthlyBudget })}
        />
        <SignOutSection
          onSignOut={async () => {
            await logoutUser();
            navigate("/login");
          }}
        />
      </div>
    </div>
  );
}
