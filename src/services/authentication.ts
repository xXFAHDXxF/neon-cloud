import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db, withTimeout } from "@/config/firebase";
import type { Profile } from "@/core/types";

/** Persistence is decided synchronously at startup, so nothing has to be awaited. */
export function prepareAuthPersistence(): Promise<void> {
  return Promise.resolve();
}

export function observeAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function loginWithEmail(email: string, password: string) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw Object.assign(new Error("OFFLINE"), { code: "auth/network-request-failed" });
  }
  const normalized = email.trim().toLowerCase();
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await signInWithEmailAndPassword(auth, normalized, password);
    } catch (error) {
      lastError = error;
      const code = String((error as { code?: string })?.code || "");
      const retryable = code === "auth/network-request-failed" || code === "auth/timeout";
      if (!retryable || attempt === 2) throw error;
      await new Promise((resolve) => window.setTimeout(resolve, 700 * (attempt + 1)));
    }
  }
  throw lastError;
}

export async function registerWithEmail(profile: {
  username: string;
  email: string;
  password: string;
  deviceId: string;
}) {
  const email = profile.email.trim().toLowerCase();
  const credential = await createUserWithEmailAndPassword(auth, email, profile.password);
  await withTimeout(setDoc(doc(db, "users", email), {
    username: profile.username.trim(),
    email,
    uid: credential.user.uid,
    deviceId: profile.deviceId,
    isOnline: false,
    activeKeyCode: null,
    isBanned: false,
    createdAt: Date.now(),
    lastLogin: Date.now(),
  }), 15000, "تم إنشاء حساب الدخول لكن تعذّر حفظ الملف الشخصي. تحقق من الإنترنت ثم سجّل الدخول.");
  return credential.user;
}

export async function sendPasswordReset(email: string) {
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
}

export async function logoutCloud() {
  await signOut(auth);
}

/**
 * Self-healing sign-in: an older registration may have created the Auth account but
 * failed to write the Firestore profile (common when a local file had no network).
 * Since the user just proved ownership of the account, recreate a safe profile.
 */
export async function ensureProfile(user: User, deviceId = ""): Promise<Profile> {
  const email = (user.email || "").toLowerCase();
  if (!email) throw new Error("PROFILE_NO_EMAIL");
  const snapshot = await withTimeout(getDoc(doc(db, "users", email)), 10000, "PROFILE_TIMEOUT");
  if (snapshot.exists()) {
    return { id: snapshot.id, ...(snapshot.data() as Profile) };
  }
  const rawName = email.split("@")[0].replace(/[._-]+/g, " ").trim().slice(0, 40);
  const username = rawName.length >= 3 ? rawName : `عضو ${rawName || "جديد"}`;
  const profile: Profile = {
    username,
    email,
    uid: user.uid,
    deviceId,
    isOnline: false,
    activeKeyCode: null,
    isBanned: false,
    createdAt: Date.now(),
    lastLogin: Date.now(),
  };
  await withTimeout(setDoc(doc(db, "users", email), profile), 12000, "PROFILE_TIMEOUT");
  return { id: email, ...profile };
}
