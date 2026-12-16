/** ثوابت التطبيق: روابط الدعم، منصة Qureo، ومهلة الخمول. */

/** تسجيل الخروج التلقائي بعد 5 دقائق من عدم النشاط. */
export const INACTIVITY_TIMEOUT = 5 * 60 * 1000;

export const SUPPORT_WHATSAPP_NUMBER = "201148553564";
export const SUPPORT_TELEGRAM = "FX_MAX7";

export const whatsappUrl = (message = "مرحباً، أحتاج مساعدة بخصوص حسابي في Neon Cloud") =>
  `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const telegramUrl = () => `https://t.me/${SUPPORT_TELEGRAM}`;

/** رابط منصة Qureo الرسمية الذي يُفتح من زر «فتح المنصة». */
export const QUREO_LOGIN_URL = "https://me-portal.qureo.education/login";
