import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig.js";
import { serializeDate } from "./firestoreUtils";
import type { UserSettings } from "./types";

const SETTINGS_COLLECTION = "userSettings";

function settingsRef(userId: string) {
  return doc(db, SETTINGS_COLLECTION, userId);
}

function mapSettings(userId: string, data: Record<string, unknown>): UserSettings {
  return {
    id: userId,
    userId,
    monthlyBudget: Number(data.monthlyBudget ?? 0),
    currency: String(data.currency ?? "USD"),
    darkMode: Boolean(data.darkMode ?? false),
    createdAt: serializeDate(data.createdAt),
    updatedAt: serializeDate(data.updatedAt),
  };
}

export async function createDefaultUserSettings(userId: string) {
  const ref = settingsRef(userId);

  await setDoc(ref, {
    userId,
    monthlyBudget: 1000,
    currency: "USD",
    darkMode: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const snapshot = await getDoc(ref);
  return mapSettings(userId, snapshot.data() ?? {});
}

export async function getUserSettings(userId: string) {
  const ref = settingsRef(userId);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return null;
  }

  return mapSettings(userId, snapshot.data());
}

export async function upsertUserSettings(
  userId: string,
  updates: Partial<Pick<UserSettings, "monthlyBudget" | "currency" | "darkMode">>,
) {
  const ref = settingsRef(userId);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    await setDoc(ref, {
      userId,
      monthlyBudget: Number(updates.monthlyBudget ?? 1000),
      currency: updates.currency ?? "USD",
      darkMode: Boolean(updates.darkMode ?? false),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    await updateDoc(ref, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  }

  const freshSnapshot = await getDoc(ref);
  return mapSettings(userId, freshSnapshot.data() ?? {});
}
