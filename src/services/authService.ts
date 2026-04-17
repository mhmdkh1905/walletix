import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { auth } from "../firebase/firebaseConfig.js";
import { createUserProfile } from "./profileService";
import { createDefaultUserSettings } from "./settingsService";
import type { UserProfile } from "./types";

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

function mapAuthUser(user: User): UserProfile {
  return {
    id: user.uid,
    fullName: user.displayName ?? "",
    email: user.email ?? "",
    createdAt: null,
    updatedAt: null,
  };
}

export async function registerUser({
  fullName,
  email,
  password,
}: RegisterPayload) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);

  if (fullName.trim()) {
    await updateProfile(credential.user, { displayName: fullName.trim() });
  }

  await createUserProfile({
    id: credential.user.uid,
    fullName: fullName.trim(),
    email: credential.user.email ?? email,
  });

  await createDefaultUserSettings(credential.user.uid);

  return mapAuthUser(credential.user);
}

export async function loginUser({ email, password }: LoginPayload) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return mapAuthUser(credential.user);
}

export async function logoutUser() {
  await signOut(auth);
}

export function getAuthenticatedUser() {
  const user = auth.currentUser;
  return user ? mapAuthUser(user) : null;
}

export function subscribeToAuthChanges(
  callback: (user: UserProfile | null) => void,
) {
  return onAuthStateChanged(auth, (user) => {
    callback(user ? mapAuthUser(user) : null);
  });
}
