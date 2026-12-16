import { readStorage, writeStorage } from "@/services/storage";

/**
 * حالة قراءة الرسائل محليًا (لكل حساب): تُحفظ بصمة (الوقت + النص) لكل رسالة أُغلقت،
 * فلا تظهر مرة أخرى حتى لو تعذّر حذفها من Firestore أو أُعيد تحميل الصفحة.
 */
const SEEN_PREFIX = "neon_seen_msg_";

export function messageSignature(prefix: string, timestamp: number, text: string) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) | 0;
  return `${prefix}_${timestamp}_${hash}`;
}

export function isMessageSeen(signature: string): boolean {
  return readStorage(SEEN_PREFIX + signature) === "1";
}

export function markMessageSeen(signature: string): void {
  writeStorage(SEEN_PREFIX + signature, "1");
}
