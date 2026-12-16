import { initializeApp } from "firebase/app";
import {
  browserSessionPersistence,
  getAuth,
  inMemoryPersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore, initializeFirestore } from "firebase/firestore";

/* The Firebase web config is a public project identifier, not a secret.
   Real protection comes from firestore.rules + Firebase Auth, included in the repo. */
const firebaseConfig = {
  apiKey: "AIzaSyAwJmYRfk4RwN4rGVUBgoSFV-Q6QvRTGp4",
  authDomain: "neon-cloud-25a57.firebaseapp.com",
  projectId: "neon-cloud-25a57",
  storageBucket: "neon-cloud-25a57.firebasestorage.app",
  messagingSenderId: "1062124951949",
  appId: "1:1062124951949:web:132561d10869dc66a685c4",
  measurementId: "G-5Y2CCVN1CG",
};

export const ADMIN_EMAIL = "ysyy8282@gmail.com";
export const FIREBASE_API_KEY = firebaseConfig.apiKey;
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;

/** المثيل الوحيد لتطبيق Firebase في المشروع (Singleton). */
export const app = initializeApp(firebaseConfig);
export const IS_LOCAL_FILE =
  typeof window !== "undefined" && window.location.protocol === "file:";

/**
 * Critical for standalone local files: Firebase's default auth initialization probes
 * IndexedDB/localStorage first. In a `file://` document that probe can hang, which made
 * every sign-in wait forever. Choosing in-memory persistence up-front avoids the probe
 * completely, so username/password works immediately from a downloaded HTML file.
 */
export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: IS_LOCAL_FILE ? inMemoryPersistence : browserSessionPersistence,
    });
  } catch {
    return getAuth(app);
  }
})();

/** Auto-detect long polling keeps Firestore reachable on restrictive networks and
    standalone-file (file://) usage, where the default WebChannel can fail. */
export const db = (() => {
  try {
    // Firestore forbids enabling both flags together; force long polling on file://
    // (null origin) and auto-detect on normal http(s) origins.
    return initializeFirestore(
      app,
      IS_LOCAL_FILE
        ? { experimentalForceLongPolling: true }
        : { experimentalAutoDetectLongPolling: true }
    );
  } catch {
    return getFirestore(app);
  }
})();

export function withTimeout<T>(promise: Promise<T>, ms: number, message = "انتهت مهلة الاتصال"): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(message)), ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });
}
