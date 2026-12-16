import { collection, deleteDoc, doc, getDoc, onSnapshot, setDoc, type Unsubscribe } from "firebase/firestore";
import { db } from "@/config/firebase";
import type { BlacklistEntry } from "@/core/types";
import { setUserBanState } from "@/features/users/users.repository";

/** نظام حظر الأجهزة: مجموعة blacklist مرتبطة ببصمة الجهاز (visitorId). */

export async function isDeviceBanned(deviceId: string) {
  if (!deviceId) return false;
  const snap = await getDoc(doc(db, "blacklist", deviceId)).catch(() => null);
  return Boolean(snap?.exists());
}

export function watchBlacklist(
  callback: (entries: BlacklistEntry[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, "blacklist"),
    (snap) =>
      callback(
        snap.docs.map((entry) => {
          const data = entry.data() as Omit<BlacklistEntry, "id" | "deviceId">;
          return { id: entry.id, deviceId: entry.id, ...data };
        })
      ),
    (error) => onError?.(error)
  );
}

export async function banDevice(entry: {
  deviceId: string;
  email: string;
  username: string;
  reason?: string;
}) {
  await setDoc(doc(db, "blacklist", entry.deviceId), {
    email: entry.email,
    username: entry.username,
    bannedAt: Date.now(),
    reason: entry.reason || "مخالفة شروط الاستخدام",
  });
  await setUserBanState(entry.email, true);
}

export async function unbanDevice(deviceId: string, email?: string) {
  await deleteDoc(doc(db, "blacklist", deviceId));
  if (email) {
    await setUserBanState(email, false);
  }
}
