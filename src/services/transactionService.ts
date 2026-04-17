import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig.js";
import { serializeDate, toRecord } from "./firestoreUtils";
import type { TransactionInput, TransactionRecord } from "./types";

const TRANSACTIONS_COLLECTION = "transactions";

function transactionsCollection() {
  return collection(db, TRANSACTIONS_COLLECTION);
}

function mapTransaction(
  id: string,
  data: Record<string, unknown>,
): TransactionRecord {
  return {
    id,
    userId: String(data.userId ?? ""),
    title: String(data.title ?? ""),
    desc: String(data.desc ?? ""),
    date: String(data.date ?? ""),
    amount: Number(data.amount ?? 0),
    type: data.type === "income" ? "income" : "expense",
    category: String(data.category ?? ""),
    createdAt: serializeDate(data.createdAt),
    updatedAt: serializeDate(data.updatedAt),
  };
}

export async function getUserTransactions(userId: string) {
  const q = query(
    transactionsCollection(),
    where("userId", "==", userId),
    orderBy("date", "desc"),
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnapshot) =>
    toRecord(docSnapshot, (id, data) =>
      mapTransaction(id, data as Record<string, unknown>),
    ),
  );
}

export async function addTransaction(userId: string, payload: TransactionInput) {
  const ref = await addDoc(transactionsCollection(), {
    userId,
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return {
    id: ref.id,
    userId,
    ...payload,
    createdAt: null,
    updatedAt: null,
  } satisfies TransactionRecord;
}

export async function updateTransaction(
  transactionId: string,
  updates: Partial<TransactionInput>,
) {
  const ref = doc(db, TRANSACTIONS_COLLECTION, transactionId);

  await updateDoc(ref, {
    ...updates,
    updatedAt: serverTimestamp(),
  });

  return transactionId;
}

export async function deleteTransaction(transactionId: string) {
  const ref = doc(db, TRANSACTIONS_COLLECTION, transactionId);
  await deleteDoc(ref);
}
