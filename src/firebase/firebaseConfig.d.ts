import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Analytics } from "firebase/analytics";
import type { Firestore } from "firebase/firestore";

export const app: FirebaseApp;
export const auth: Auth;
export const db: Firestore;
export const analytics: Analytics | null;

declare const firebaseApp: FirebaseApp;
export default firebaseApp;
