import type { PageId } from "./types";

/** تعريف مسارات التطبيق (صفحات SPA) وترتيبها وقواعد الدور. */

export const PAGE_ORDER: PageId[] = [
  "home",
  "accounts",
  "generate-key",
  "keys-list",
  "blacklist",
  "logs",
  "key-input",
  "page-solve",
  "page-test",
  "faq",
];

/** صفحات لا تظهر ولا تُفتح إلا للمشرف. */
export const ADMIN_PAGES: PageId[] = ["accounts", "generate-key", "keys-list", "blacklist", "logs"];

/** صفحات المحتوى التي تتطلب مفتاح وصول نشطًا. */
export const KEY_PAGES: PageId[] = ["page-solve", "page-test"];

export const PAGE_LABELS: Record<PageId, string> = {
  home: "الرئيسية",
  accounts: "إدارة الحسابات",
  "generate-key": "توليد مفتاح",
  "keys-list": "المفاتيح",
  blacklist: "القائمة السوداء",
  logs: "سجل العمليات",
  "key-input": "تفعيل المفتاح",
  "page-solve": "حل المنصة",
  "page-test": "مساحة الاختبار",
  faq: "الأسئلة الشائعة",
};

export const isAdminPage = (page: PageId): boolean => ADMIN_PAGES.includes(page);
export const isKeyPage = (page: PageId): boolean => KEY_PAGES.includes(page);
