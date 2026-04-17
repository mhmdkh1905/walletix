import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";

export function serializeDate(value: unknown): string | null {
  if (!value) {
    return null;
  }

  if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof value.toDate === "function"
  ) {
    return value.toDate().toISOString();
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "string") {
    return value;
  }

  return null;
}

export function toRecord<T>(
  snapshot: QueryDocumentSnapshot<DocumentData>,
  mapper: (id: string, data: DocumentData) => T,
) {
  return mapper(snapshot.id, snapshot.data());
}
