/** دوال تحقق وتنسيق مشتركة بين الصفحات (بدون أي اعتماد على React). */

export function isValidEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}

/** تنسيق كود المفتاح أثناء الكتابة: مجموعات من 5 خانات مفصولة بشرطة (مع دعم المفاتيح القديمة lowercase). */
export function formatKeyInput(value: string): string {
  const sanitized = value.replace(/[^A-Za-z0-9-]/g, "").slice(0, 24);
  if (sanitized.includes("-")) return sanitized;
  const clean = sanitized.replace(/-/g, "").slice(0, 20);
  return clean.match(/.{1,5}/g)?.join("-") || clean;
}

export interface ParsedLevels {
  valid: boolean;
  normalized: string;
  error?: string;
}

/** تحويل نص المستويات (all / 1-20 / 1,3,5) إلى صيغة موحّدة مع التحقق من المدى 1–42. */
export function parseLevels(value: string): ParsedLevels {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "all") return { valid: true, normalized: "all" };
  const chunks = trimmed.split(",").map((part) => part.trim()).filter(Boolean);
  for (const chunk of chunks) {
    const match = chunk.match(/^(\d{1,2})(?:\s*-\s*(\d{1,2}))?$/);
    if (!match) return { valid: false, normalized: "", error: "استخدم صيغة 1-20 أو 1,3,5 أو اتركه فارغاً للكل." };
    const from = Number(match[1]);
    const to = match[2] ? Number(match[2]) : from;
    if (from < 1 || to > 42 || from > to) {
      return { valid: false, normalized: "", error: "المستويات يجب أن تكون بين 1 و 42 وبترتيب صحيح." };
    }
  }
  return { valid: true, normalized: chunks.join(",") };
}
