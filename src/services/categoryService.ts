import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig.js";
import { serializeDate, toRecord } from "./firestoreUtils";
import type { CategoryRecord, TransactionType } from "./types";

const CATEGORIES_COLLECTION = "categories";
const DEFAULT_CATEGORIES = [
  { name: "Food & Drinks", type: "expense", color: "#fb923c" },
  { name: "Shopping", type: "expense", color: "#f472b6" },
  { name: "Bills & Utilities", type: "expense", color: "#f97316" },
  { name: "Health", type: "expense", color: "#34d399" },
  { name: "Transport", type: "expense", color: "#60a5fa" },
  { name: "Education", type: "expense", color: "#06b6d4" },
  { name: "Freelance", type: "income", color: "#7c3aed" },
  { name: "Salary", type: "income", color: "#2dd4bf" },
] as const;

function categoriesCollection() {
  return collection(db, CATEGORIES_COLLECTION);
}

function mapCategory(id: string, data: Record<string, unknown>): CategoryRecord {
  return {
    id,
    userId: data.userId ? String(data.userId) : null,
    name: String(data.name ?? ""),
    type:
      data.type === "income" || data.type === "expense"
        ? (data.type as TransactionType)
        : null,
    color: data.color ? String(data.color) : null,
    icon: data.icon ? String(data.icon) : null,
    createdAt: serializeDate(data.createdAt),
  };
}

export async function getCategories(userId?: string) {
  const baseQuery = userId
    ? query(
        categoriesCollection(),
        where("userId", "in", [null, userId]),
        orderBy("name", "asc"),
      )
    : query(categoriesCollection(), where("userId", "==", null), orderBy("name", "asc"));

  const snapshot = await getDocs(baseQuery);

  return snapshot.docs.map((docSnapshot) =>
    toRecord(docSnapshot, (id, data) =>
      mapCategory(id, data as Record<string, unknown>),
    ),
  );
}

export async function createCategory(payload: {
  userId?: string | null;
  name: string;
  type?: TransactionType | null;
  color?: string | null;
  icon?: string | null;
}) {
  const ref = await addDoc(categoriesCollection(), {
    userId: payload.userId ?? null,
    name: payload.name,
    type: payload.type ?? null,
    color: payload.color ?? null,
    icon: payload.icon ?? null,
    createdAt: serverTimestamp(),
  });

  return {
    id: ref.id,
    userId: payload.userId ?? null,
    name: payload.name,
    type: payload.type ?? null,
    color: payload.color ?? null,
    icon: payload.icon ?? null,
    createdAt: null,
  } satisfies CategoryRecord;
}

export async function ensureDefaultCategories() {
  const existing = await getCategories();

  if (existing.length > 0) {
    return existing;
  }

  await Promise.all(
    DEFAULT_CATEGORIES.map((category) =>
      createCategory({
        name: category.name,
        type: category.type,
        color: category.color,
      }),
    ),
  );

  return getCategories();
}
