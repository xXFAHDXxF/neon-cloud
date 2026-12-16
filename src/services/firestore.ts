import type { DocumentData } from "firebase/firestore";

/** أدوات مشتركة منخفضة المستوى لطبقة Firestore. */

/** يحوّل نتائج الاستعلام إلى مصفوفة كائنات مع إضافة معرّف المستند. */
export const mapDocs = <T,>(docs: { id: string; data: () => DocumentData }[]): T[] =>
  docs.map((entry) => ({ id: entry.id, ...(entry.data() as T) }));

/** استخراج كود خطأ Firebase/الأخطاء الداخلية بشكل موحّد. */
export function firebaseErrorCode(error: unknown): string {
  if (typeof error === "object" && error && "code" in error) return String((error as { code: string }).code);
  if (error instanceof Error) return error.message;
  return "UNKNOWN";
}
