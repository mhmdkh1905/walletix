import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig.js";
import { serializeDate } from "./firestoreUtils";
import type { UserProfile } from "./types";

const USERS_COLLECTION = "users";

function mapUserProfile(id: string, data: Record<string, unknown>): UserProfile {
  return {
    id,
    fullName: String(data.fullName ?? ""),
    email: String(data.email ?? ""),
    createdAt: serializeDate(data.createdAt),
    updatedAt: serializeDate(data.updatedAt),
  };
}

export async function createUserProfile(profile: {
  id: string;
  fullName: string;
  email: string;
}) {
  const ref = doc(db, USERS_COLLECTION, profile.id);

  await setDoc(ref, {
    fullName: profile.fullName,
    email: profile.email,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const snapshot = await getDoc(ref);
  return mapUserProfile(snapshot.id, snapshot.data() ?? profile);
}

export async function getUserProfile(userId: string) {
  const ref = doc(db, USERS_COLLECTION, userId);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return null;
  }

  return mapUserProfile(snapshot.id, snapshot.data());
}

export async function updateUserProfile(
  userId: string,
  updates: Partial<Pick<UserProfile, "fullName" | "email">>,
) {
  const ref = doc(db, USERS_COLLECTION, userId);

  await updateDoc(ref, {
    ...updates,
    updatedAt: serverTimestamp(),
  });

  const snapshot = await getDoc(ref);
  return mapUserProfile(snapshot.id, snapshot.data() ?? {});
}
