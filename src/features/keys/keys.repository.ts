import {
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  runTransaction,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { mapDocs } from "@/services/firestore";
import type { AccessKey, Profile } from "@/core/types";

/** كل عمليات مفاتيح الوصول: الإنشاء، التعديل، الحذف، التفعيل الذرّي، والمتابعة اللحظية. */

export function watchKeys(
  callback: (keys: AccessKey[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, "keys"),
    (snap) => callback(mapDocs<AccessKey>(snap.docs)),
    (error) => onError?.(error)
  );
}

export function watchSingleKey(code: string, callback: (key: AccessKey | null) => void): Unsubscribe {
  return onSnapshot(
    doc(db, "keys", code),
    (snap) => callback(snap.exists() ? ({ id: snap.id, ...(snap.data() as AccessKey) } as AccessKey) : null),
    () => callback(null)
  );
}

export async function setUserKey(email: string, code: string | null) {
  await updateDoc(doc(db, "users", email), { activeKeyCode: code });
}

export async function createAccessKey(key: AccessKey) {
  const code = key.code.trim().toUpperCase();
  await setDoc(doc(db, "keys", code), { ...key, code });
  return code;
}

export async function patchAccessKey(code: string, updates: Partial<AccessKey>) {
  await updateDoc(doc(db, "keys", code), updates);
}

export async function removeAccessKey(code: string) {
  await deleteDoc(doc(db, "keys", code));
}

/**
 * Atomic redemption prevents the device-limit race that existed in the old client:
 * two simultaneous redemptions can no longer both pass the limit check.
 */
export async function redeemAccessKey(code: string, profile: Profile) {
  const raw = code.trim();
  const normalized = raw.toUpperCase();
  if (raw.replace(/-/g, "").length < 12 || raw.replace(/-/g, "").length > 20) {
    throw new Error("KEY_FORMAT");
  }
  // Legacy keys could contain lowercase letters in their document id.
  const probe = await getDoc(doc(db, "keys", raw)).catch(() => null);
  const target = probe?.exists() ? raw : normalized;
  const keyRef = doc(db, "keys", target);
  const userRef = doc(db, "users", profile.email.toLowerCase());
  return runTransaction(db, async (transaction) => {
    const keySnap = await transaction.get(keyRef);
    if (!keySnap.exists()) throw new Error("KEY_NOT_FOUND");
    const key = keySnap.data() as AccessKey;
    if (key.claimedAt && key.expiry && Date.now() > key.expiry) throw new Error("KEY_EXPIRED");
    const devices = key.devicesUsed || [];
    const existing = devices.find((device) => device.email?.toLowerCase() === profile.email.toLowerCase());
    if (!existing && devices.length >= key.deviceLimit) throw new Error("DEVICE_LIMIT");
    const claimedAt = key.claimedAt || Date.now();
    const expiry = key.expiry || claimedAt + key.durationMs;
    if (!existing) {
      transaction.update(keyRef, {
        claimedAt,
        expiry,
        devicesUsed: arrayUnion({
          username: profile.username,
          email: profile.email,
          deviceId: profile.deviceId || "",
          joinedAt: Date.now(),
        }),
      });
    }
    transaction.update(userRef, { activeKeyCode: target });
    return { code: target, pages: key.pages, allowedLevels: key.allowedLevels, expiry, claimedAt };
  });
}

export async function touchKeyExpiry(code: string, expiry: number) {
  await updateDoc(doc(db, "keys", code), { expiry }).catch(() => undefined);
}
