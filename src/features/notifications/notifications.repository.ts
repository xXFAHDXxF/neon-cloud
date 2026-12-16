import { deleteDoc, doc, onSnapshot, setDoc, type Unsubscribe } from "firebase/firestore";
import { ADMIN_EMAIL, db } from "@/config/firebase";
import type { Broadcast, InboxMessage } from "@/core/types";

/** الإشعارات: البث العام (settings/broadcast) والرسائل الخاصة (messages/{email}). */

export function watchBroadcast(callback: (broadcast: Broadcast | null) => void): Unsubscribe {
  return onSnapshot(
    doc(db, "settings", "broadcast"),
    (snap) => callback(snap.exists() ? (snap.data() as Broadcast) : null),
    () => callback(null)
  );
}

export function watchInbox(email: string, callback: (message: InboxMessage | null) => void): Unsubscribe {
  const safeEmail = email.toLowerCase();
  return onSnapshot(
    doc(db, "messages", safeEmail),
    (snap) => callback(snap.exists() ? (snap.data() as InboxMessage) : null),
    () => callback(null)
  );
}

export async function pushBroadcast(text: string, tone: Broadcast["tone"] = "info") {
  await setDoc(doc(db, "settings", "broadcast"), { text, tone, timestamp: Date.now() });
}

export async function sendUserMessage(email: string, text: string) {
  await setDoc(doc(db, "messages", email.toLowerCase()), {
    text,
    timestamp: Date.now(),
    from: ADMIN_EMAIL,
  });
}

export async function clearInbox(email: string) {
  await deleteDoc(doc(db, "messages", email.toLowerCase()));
}
