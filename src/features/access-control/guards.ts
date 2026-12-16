import { ADMIN_PAGES } from "@/core/router";
import { getKeyStatus } from "@/utils/formatters";
import type { AccessKey, PageId } from "@/core/types";

/** قواعد التحكم في الوصول (Access Control) — دوال نقية قابلة للاختبار. */

/** هل هذا الحساب مسجّل ضمن أجهزة المفتاح؟ */
export function isKeyMember(key: AccessKey | null | undefined, email?: string | null): boolean {
  if (!key || !email) return false;
  const target = email.toLowerCase();
  return Boolean(key.devicesUsed?.some((device) => device.email?.toLowerCase() === target));
}

/**
 * هل يمنح المفتاح هذا الحساب الوصول إلى صفحة معيّنة الآن؟
 * يجمع: وجود المفتاح + حالته (active) + عضوية الجهاز + تضمين الصفحة في pages.
 */
export function isKeyPageAllowed(
  key: AccessKey | null | undefined,
  email: string | null | undefined,
  page: PageId,
  now: number
): boolean {
  if (!key || !email) return false;
  if (getKeyStatus(key, now) !== "active") return false;
  if (!isKeyMember(key, email)) return false;
  return (key.pages || []).includes(page);
}

/** صفحات الإدارة محصورة بالمشرف فقط. */
export function isPageAllowedForRole(page: PageId, isAdmin: boolean): boolean {
  return isAdmin || !ADMIN_PAGES.includes(page);
}
