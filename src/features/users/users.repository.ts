import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  updateDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db, withTimeout } from "@/config/firebase";
import { mapDocs } from "@/services/firestore";
import type { Profile } from "@/core/types";

/** كل عمليات قراءة/كتابة مجموعة users ومتابعة الحضور. */

export async function fetchProfile(email: string): Promise<Profile | null> {
  const snap = await getDoc(doc(db, "users", email.toLowerCase()));
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Profile) };
}

/** Handles the brief moment where Auth is ready before the Firestore profile is written. */
export async function fetchProfileWithRetry(email: string, attempts = 3): Promise<Profile | null> {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const profile = await withTimeout(fetchProfile(email), 9000, "PROFILE_TIMEOUT").catch(() => null);
    if (profile) return profile;
    await new Promise((resolve) => setTimeout(resolve, 450));
  }
  return null;
}

export async function setOnlineState(email: string, isOnline: boolean) {
  if (!email) return;
  await updateDoc(doc(db, "users", email), { isOnline, lastSeen: Date.now() }).catch(() => undefined);
}

export async function recordLogin(email: string) {
  await updateDoc(doc(db, "users", email), { lastLogin: Date.now(), isOnline: true }).catch(() => undefined);
}

export function watchAccounts(
  callback: (accounts: Profile[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, "users"),
    (snap) => callback(mapDocs<Profile>(snap.docs)),
    (error) => onError?.(error)
  );
}

export function watchProfile(email: string, callback: (profile: Profile | null) => void): Unsubscribe {
  return onSnapshot(
    doc(db, "users", email.toLowerCase()),
    (snap) => callback(snap.exists() ? ({ id: snap.id, ...(snap.data() as Profile) } as Profile) : null),
    () => undefined
  );
}

export async function removeAccountRecord(email: string) {
  await deleteDoc(doc(db, "users", email));
}

/** تبديل حالة الحظر على ملف العضو (تستخدمها وحدة القائمة السوداء). */
export async function setUserBanState(email: string, banned: boolean): Promise<void> {
  const updates = banned ? { isBanned: true, isOnline: false } : { isBanned: false };
  await updateDoc(doc(db, "users", email), updates).catch(() => undefined);
}
