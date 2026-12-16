import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import type { LogEntry } from "@/core/types";

/** سجل العمليات: كتابة فقط للجميع، وقراءة للمشرف عبر قاعدة Firestore. */

export function watchLogs(
  callback: (logs: LogEntry[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const logsQuery = query(collection(db, "logs"), orderBy("timestamp", "desc"), limit(120));
  return onSnapshot(
    logsQuery,
    (snap) => callback(snap.docs.map((entry) => ({ id: entry.id, ...(entry.data() as Omit<LogEntry, "id">) }))),
    (error) => onError?.(error)
  );
}

export async function writeLog(action: string, details: string, by: string) {
  await setDoc(doc(collection(db, "logs")), {
    action,
    details,
    by,
    timestamp: Date.now(),
  }).catch(() => undefined);
}

export async function downloadLogsBackup() {
  const snap = await getDocs(collection(db, "logs"));
  return snap.docs.map((entry) => entry.data());
}
