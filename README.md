# NEON CLOUD — Prism Vault

بوابة سحابية آمنة لإدارة الوصول والمفاتيح والحسابات، مع منصة حلول JavaScript (Qureo) **مدمجة بالكامل** داخل التطبيق.

هذا هو **نفس مشروع NEON CLOUD** بعد إعادة هيكلته إلى Modular Architecture، ثم تجهيزه للبناء والنشر التلقائي عبر GitHub Actions. لم يتغيّر التصميم ولا الألوان ولا الخطوط ولا الهوية البصرية ولا وظائف الأنظمة ولا إعداد Firebase ولا بنية البيانات.

> ### 🪟 لا تحتاج إلى Node.js أو Vite على جهازك (Windows 7 مدعوم)
> كل عمليات `npm ci` والتحقق والبناء والنشر تتم **على خوادم GitHub Actions (Ubuntu)**.
> أنت تحتاج فقط متصفحًا وحساب GitHub. اتبع الدليل خطوة بخطوة:
> **[`GITHUB-UPLOAD-GUIDE.md`](./GITHUB-UPLOAD-GUIDE.md)**

---

## 1) للمطوّر: التشغيل المحلي (اختياري — ليس مطلوبًا للنشر)

```bash
npm ci             # تثبيت نظيف مطابق لـ package-lock.json
npm run dev        # تطوير → http://localhost:5173/neon-cloud/
npm run validate   # فحص الواردات والدورات والأنماط وFirebase والمستويات والـ Workflow
npm run build      # tsc --noEmit + vite build + تحديث neon-cloud.html
npm run preview    # معاينة نسخة الإنتاج
```

- `base` في `vite.config.js` = `"/neon-cloud/"` (مطلوب لـ GitHub Pages).
- للتطوير على الجذر `/` فقط: `VITE_BASE=/ npm run dev`.
- **لا تحتاج أي أمر مما سبق** إن كنت ترفع إلى GitHub من المتصفح؛ الـ Workflow يشغّل نفس الأوامر هناك.

### مخرجات البناء

```
dist/
└── index.html        # الموقع كاملًا (JS + CSS مضمّنان) — هذا وحده ما يُنشر على GitHub Pages
neon-cloud.html       # نسخة معاينة مستقلة مطابقة (يُحدّثها البناء تلقائيًا عبر scripts/emit-single-file.mjs)
```

- الملفات التي لها مسار `.css` أو `.js` خارجية غير موجودة في `dist` (كل شيء مضمّن داخل `index.html`)، ولا يعتمد الموقع المنشور على أي ملف خارج `dist`.
- `node_modules/` و`dist/` غير مضمّنين في الحزمة المصدرية؛ GitHub Actions يعيد إنشاءهما.

---

## 2) الحزمة النهائية وطريقة الرفع

- **`NEON-CLOUD-MODULARIZED.zip`** في جذر مساحة العمل، ويحتوي على مجلد واحد باسم **`NEON-CLOUD-MODULARIZED/`** بداخله 110 ملفات المشروع.
- **الرفع:** ارفع **محتويات** `NEON-CLOUD-MODULARIZED/` إلى **جذر المستودع** (حتى يكون `package.json` و`vite.config.js` و`index.html` في أول صفحة من المستودع). التفاصيل الكاملة في [`GITHUB-UPLOAD-GUIDE.md`](./GITHUB-UPLOAD-GUIDE.md).
- لا ترفع `node_modules` أو `dist` (غير موجودين في الحزمة أصلًا).

| العنصر | العدد |
| --- | --- |
| `src/` | 93 (84 TS/TSX + 9 CSS) |
| ملفات الجذر | 12 |
| `scripts/` | 2 |
| `docs/` (نسخة الرجوع) | 1 |
| `backup/` (نسخة احتياطية) | 1 |
| `.github/workflows/` | 1 |
| **الإجمالي داخل مجلد/حزمة التسليم** | **110** |

---

## 3) الهيكل النهائي

```
NEON-CLOUD-MODULARIZED/            ← داخل ZIP (في GitHub تكون هذه هي جذر المستودع)
│
├── index.html                     # صفحة الدخول + شاشة الإقلاع + أيقونة favicon (SVG data URI)
├── package.json
├── package-lock.json
├── vite.config.js                 # base: "/neon-cloud/" + alias @ → src + singlefile
├── tsconfig.json
├── .gitignore / .firebaserc
├── firebase.json / firestore.rules
├── README.md
├── GITHUB-UPLOAD-GUIDE.md         # دليل الرفع من المتصفح (Windows 7)
├── neon-cloud.html                # ناتج بناء مستقل للمعاينة (لا يُستخدم للنشر)
├── docs/index.html                # الموقع السابق كاملًا — للرجوع عند النشر من /docs
├── backup/neon-cloud.pre-modularization.html
│
├── scripts/
│   ├── emit-single-file.mjs       # dist/index.html → neon-cloud.html
│   └── validate-project.mjs       # فحص آلي للواردات والدورات والأنماط وFirebase والمستويات
│
├── .github/workflows/deploy.yml   # البناء والنشر التلقائي إلى GitHub Pages
│
└── src/
    ├── main.tsx                   # نقطة الدخول (ErrorBoundary + استيراد main.css + <App/>)
    ├── App.tsx                    # جذر التركيب: الجلسة، الاشتراكات الحيّة، الأكشنز
    │
    ├── config/firebase.ts         # إعداد Firebase (مثيل واحد app/auth/db) + ADMIN_EMAIL + withTimeout
    │
    ├── core/
    │   ├── types.ts               # أنواع البيانات (Profile, AccessKey, LogEntry, …) بنفس الحقول
    │   ├── workspace.ts           # عقود WorkspaceValue / WorkspaceActions
    │   ├── WorkspaceProvider.tsx  # React Context لمساحة العمل
    │   └── router.ts              # المسارات وترتيبها وقواعد الدور (ADMIN_PAGES / KEY_PAGES)
    │
    ├── services/
    │   ├── authentication.ts      # login / register / logout / observeAuth / ensureProfile
    │   ├── firestore.ts           # أدوات Firestore منخفضة المستوى
    │   ├── storage.ts             # وصول آمن إلى localStorage
    │   └── export.ts              # تنزيل JSON / CSV / TXT
    │
    ├── features/
    │   ├── users/users.repository.ts             # users، الحضور isOnline/lastLogin، حذف/حظر ملف العضو
    │   ├── keys/keys.repository.ts               # إنشاء/تعديل/حذف/استرداد ذرّي للمفاتيح
    │   ├── keys/key-generator.ts                 # مولّد أكواد 20 حرفًا آمنًا (crypto)
    │   ├── blacklist/blacklist.repository.ts     # حظر الأجهزة blacklist/{deviceId}
    │   ├── notifications/notifications.repository.ts # settings/broadcast + messages/{email}
    │   ├── activity-logs/activity-log.repository.ts  # logs
    │   ├── messages/message-state.ts             # بصمة الرسالة المقروءة (منع التكرار)
    │   └── access-control/guards.ts              # isKeyMember / isKeyPageAllowed / isPageAllowedForRole
    │
    ├── auth/AuthView.tsx          # الدخول + إنشاء الحساب + الستارة الهولوغرافية + نافذة الدعم
    │
    ├── pages/
    │   ├── dashboard/HomePage.tsx
    │   ├── admin/{AccountsPage,GenerateKeyPage,KeysPage,BlacklistPage,LogsPage}.tsx
    │   ├── access/KeyInputPage.tsx
    │   ├── solutions/QureoPage.tsx     # منصة الحلول المدمجة (42 مستوى)
    │   ├── testing/TestingPage.tsx     # مساحة الاختبار (mode="test")
    │   └── faq/FaqPage.tsx
    │
    ├── components/
    │   ├── layout/Dashboard.tsx        # الشريط الجانبي/العلوي + التنقل السريع + النوافذ
    │   └── shared/
    │       ├── ui.tsx                  # نظام التصميم (Brand, Modal, Toast, Charts, Cards…)
    │       ├── CosmicBackdrop.tsx      # الخلفية التفاعلية (Canvas/المدارات/البلازما)
    │       └── ConnectionCheck.tsx     # تشخيص الاتصال بـ Firebase
    │
    ├── data/levels/
    │   ├── index.ts                    # QUREO_LEVELS + QUREO_AVAILABLE_LEVELS
    │   ├── types.ts
    │   └── level-01.ts … level-42.ts   # كل مستوى في ملف مستقل
    │
    ├── styles/
    │   ├── main.css                    # @import tailwindcss + الاستيرادات المحلية
    │   ├── variables.css               # @theme + الألوان/الظلال + الوضع الفاتح
    │   ├── base.css                    # إعادة الضبط وقواعد الوسوم
    │   ├── background.css              # الخلفية الكونية
    │   ├── components.css              # الأزرار، الحقول، البطاقات، الجداول، النوافذ، التوست
    │   ├── auth.css                    # شاشة الدخول والستارة والحركات
    │   ├── dashboard.css               # هيكل لوحة التحكم (الطرفية العائمة)
    │   ├── animations.css              # keyframes المشتركة
    │   └── responsive.css              # prefers-reduced-motion
    │
    └── utils/
        ├── cn.ts                       # دمج أصناف Tailwind
        ├── constants.ts                # INACTIVITY_TIMEOUT + روابط واتساب/تيليجرام/Qureo
        ├── formatters.ts               # التواريخ، المدد، المستويات، حالة المفتاح
        ├── validators.ts               # البريد، كود المفتاح، مدى المستويات
        ├── device.ts                   # بصمة الجهاز (FingerprintJS + بديل محلي آمن)
        └── sfx.ts                      # المؤثرات الصوتية (WebAudio)
```

### قاعدة الاعتماديات (بدون دورات)

```
pages / components → features → services → config
pages              → utils / core (types, guards)
App.tsx            → services + features + core
```

- `config/firebase.ts` لا يستورد أي وحدة داخلية (عدا Firebase).
- `utils/*` و`core/types.ts` و`core/router.ts` و`features/access-control/guards.ts` دوال/types نقية بلا React.
- الصفحات لا تتصل بـ Firebase مباشرة؛ كل القراءات/الكتابات تمر عبر `features/` و`services/`.
- **لا توجد Circular Dependencies** — يتحقق منها `npm run validate` آليًا.

---

## 4) خريطة الانتقال (قبل → بعد)

| قبل | بعد |
| --- | --- |
| `src/lib/cloud.ts` (441 سطرًا) | `config/firebase.ts` + `services/authentication.ts` + `services/firestore.ts` + مستودعات: `features/users`، `features/keys`، `features/blacklist`، `features/notifications`، `features/activity-logs` |
| `src/lib/format.ts` / `types.ts` / `workspace.ts` | `src/utils/formatters.ts` / `src/core/types.ts` / `src/core/workspace.ts` |
| `src/lib/device.ts` / `sfx.ts` / `support.ts` | `src/utils/device.ts` / `sfx.ts` / `constants.ts` + `features/messages/message-state.ts` |
| `src/components/ui.tsx` | `src/components/shared/ui.tsx` (نظام التصميم) |
| `src/components/{CosmicBackdrop,ConnectionCheck}.tsx` | `src/components/shared/` |
| `src/components/WorkspaceProvider.tsx` | `src/core/WorkspaceProvider.tsx` |
| `src/components/Dashboard.tsx` | `src/components/layout/Dashboard.tsx` |
| `src/components/AuthView.tsx` | `src/auth/AuthView.tsx` |
| `src/components/pages/*.tsx` | `src/pages/dashboard\|admin\|access\|solutions\|testing\|faq/` |
| `src/lib/qureoData.ts` + `qureoExtra.ts` | `src/data/levels/index.ts` + `level-01.ts` … `level-42.ts` + `types.ts` |
| `src/index.css` (1690 سطرًا) | `src/styles/` (9 ملفات) |
| — (جديد في هذه الجولة) | `scripts/validate-project.mjs`، `GITHUB-UPLOAD-GUIDE.md`، `docs/index.html` للرجوع، `vite.config.js` بدل `vite.config.ts` |

---

## 5) Firebase — كما هو دون أي تغيير

| العنصر | القيمة/الحالة |
| --- | --- |
| المشروع | `neon-cloud-25a57` |
| الإعداد | `config/firebase.ts` — نفس `apiKey` / `authDomain` / `storageBucket` / `appId` / `measurementId` |
| التهيئة | **مرة واحدة فقط**: `initializeApp` + `initializeAuth` + `initializeFirestore` (مثيل واحد يُستورد في كل مكان) |
| المصادقة | Firebase Auth (Email/Password) |
| Firestore | `users/{email}` · `keys/{code}` · `blacklist/{deviceId}` · `logs/{autoId}` · `messages/{email}` · `settings/broadcast` — نفس الأسماء والحقول |
| الأسرار | لا توجد مفاتيح إدارية/أسرار في الواجهة (Config الويب ليس سرًا؛ الحماية الحقيقية من قواعد Firestore) |

- **الجلسة:** على `file://` تُستخدم جلسة في الذاكرة (تمنع تعليق IndexedDB)، وعلى http(s) `sessionStorage`. تسجيل خروج تلقائي بعد **5 دقائق** من عدم النشاط.
- **Firestore:** Long-Polling مفروض على `file://`، وكشف تلقائي على http(s).
- `firestore.rules` لم تُعدّل في هذه الجولة — انشرها من Firebase Console إن لم تكن منشورة.
- **مهم للنشر:** أضف النطاق `xxfahdxxf.github.io` في Firebase → Authentication → Settings → **Authorized domains**.

---

## 6) بيانات المستويات (Qureo)

- **42 مستوى** في 42 ملفًا مستقلًا: `src/data/levels/level-01.ts` … `level-42.ts` + `index.ts` + `types.ts`.
- الإجماليات: **113 درسًا · 476 سؤالًا · 393 إجابة كود**.
- تم التحقق آليًا من تطابق المحتوى بعد النقل مع البيانات القبلية حرفيًا (76,273 بايت)، ولا يزال الفحص يعرض نفس الإجماليات في `npm run validate`.
- الشكل الموحد:

```ts
import type { QureoLevel } from "./types";

const level01: QureoLevel = {
  title: "المستوى الأول — الأساسيات",
  lessons: [
    { title: "الدرس الأول — …", questions: [{ q: "نص السؤال", a: "الإجابة أو الكود", code: false }] },
  ],
};

export default level01;
```

- `QureoPage` تتحقق من الصلاحية عبر `isKeyPageAllowed(activeKey, email, "page-solve", now)` ثم تفلتر الأسئلة حسب `allowedLevels`. زر «فتح المنصة» يفتح `https://me-portal.qureo.education/login`، ولا يوجد اعتماد حيّ على `index2.html`.

---

## 7) الأنماط

- التصميم الأصلي كما هو (Prism Vault): الألوان `#040406` · `#00f0ff` · `#3b82f6` · `#a855f7` · `#ff2d95` · `#22e6a0`، والخطوط `IBM Plex Sans Arabic` + `Noto Kufi Arabic`.
- CSS مُقسّم إلى 9 متتبعات في `src/styles/` مُجمّعة عبر `main.css` (Tailwind ← المتغيرات ← الأساس ← الخلفية ← المكونات ← الدخول ← لوحة التحكم ← الحركات ← تقليل الحركة).
- لم تتغير أي قيمة/حركة/خطوة أثناء النقل.

---

## 8) GitHub Actions — البناء والنشر التلقائي

**الملف:** `.github/workflows/deploy.yml` — التشغيل عند Push إلى `main` (وكذلك `master`) أو يدويًا عبر `workflow_dispatch`.

**الخطوات في الوظيفة `Build (Ubuntu)`:**

1. `actions/checkout@v7` — تنزيل ملفات المستودع.
2. `actions/setup-node@v7` مع **Node.js 24 LTS** على `ubuntu-latest`.
3. `npm ci` — تثبيت نظيف من `package-lock.json`.
4. `npm run validate` — فحص الواردات/الدورات/الأنماط/Firebase/المستويات/الـWorkflow.
5. `npm run build` — `tsc --noEmit` ثم `vite build` ثم تحديث `neon-cloud.html`.
6. خطوة تحقق: وجود `dist` و`dist/index.html` (تطبع حجم الملف).
7. `actions/configure-pages@v6`.
8. `actions/upload-pages-artifact@v5` برفع **`dist` فقط**.
9. وظيفة `Deploy (GitHub Pages)` بـ `actions/deploy-pages@v5` عبر بيئة `github-pages`.

**الصلاحيات:** `contents: read` · `pages: write` · `id-token: write` — والتزامن `group: pages` مع `cancel-in-progress: false`.

**الإعداد المطلوب من GitHub (مرة واحدة):**
**Settings → Pages → Build and deployment → Source = GitHub Actions**. لا ترفع `src` للنشر ولا تضبط فرعًا؛ GitHub Pages ينشر محتوى `dist` من الـ Artifact فقط.

**الرابط:** يبقى كما هو **https://xxfahdxxf.github.io/neon-cloud/** لأن `base: "/neon-cloud/"`.

---

## 9) التحقق والاختبارات (نتائج فعلية)

### أُجري في هذه الجولة ✅

| الاختبار | النتيجة |
| --- | --- |
| `npm ci` على Node 20.20.2 / npm 10.8.2 (من `package-lock.json` بتثبيت نظيف) | ✅ |
| `npm run validate` | ✅ **PASSED** — 12 فحصًا، 222 استيرادًا محليًا كلها موجودة، **0** دورات (71 وحدة)، 9 ملفات CSS مرتبطة، 42 مستوى (113 درسًا/476 سؤالًا/393 إجابة كود)، Workflow مكتمل |
| `tsc --noEmit` | ✅ بلا أخطاء |
| `npm run build` | ✅ `dist/index.html` = 1,028,095 بايت (JS+CSS مضمّنان) + `neon-cloud.html` |
| فحص YAML للـ Workflow بمحلل `yaml` | ✅ `on: push/workflow_dispatch` · jobs: `build`, `deploy` · Node `24` · upload path `dist` · deploy-pages@v5 |
| فك `NEON-CLOUD-MODULARIZED.zip` (نسخة اختبار سابقة) ثم `npm ci` → `validate` → `build` على **Node v24.24.0 / npm 11.21.3** (نفس ما يستخدمه Actions) | ✅ بلا أخطاء |
| تشغيل `vite preview` للنسخة المبنية على `/neon-cloud/` واختبارها بمتصفح Chromium (Playwright) | ✅ 200 على المسار الفرعي |
| صفحة الدخول: العنوان، `lang=ar`, `dir=rtl`, خلفية `rgb(4,4,6)`, خط `IBM Plex Sans Arabic`, شكل Prism Vault، الشعار السداسي، 21 زرًا | ✅ بلا أخطاء صفحة |
| التبديل «الستارة الهولوغرافية» إلى إنشاء الحساب | ✅ ظهر نموذج التسجيل |
| نافذة «نسيت كلمة المرور؟» → الدعم | ✅ واتساب `wa.me/201148553564` + تيليجرام `t.me/FX_MAX7` + لا إرسال بريد |
| تسجيل دخول ببيانات خاطئة | ✅ رسالة عربية صحيحة خلال ~0.5 ثانية |
| تسجيل حساب تجريبي ثم **تسجيل دخول حقيقي** من الواجهة | ✅ فُتحت لوحة التحكم خلال **~1.5 ثانية** — بلا أخطاء صفحة |
| تكرار الإشعار المخزّن (Broadcast) | ✅ ظهر مرة واحدة؛ بعد إغلاقه: 0 نوافذ (لا يتكرر) |
| مؤقّت الجلسة | ✅ يبدأ من `00:05:00` |
| تسجيل الخروج من الواجهة | ✅ عاد إلى شاشة الدخول (مع نافذة تأكيد) |
| التحقق من `dist/index.html` | ✅ لا توجد مراجع أصول `/neon-cloud/assets/...` خارجية (كل شيء مضمّن) — الأيقونات lucide-react مضمّنة، الـ favicon data URI، الخطوط عبر Google Fonts |

### أُجري في الجولة السابقة (منطق التطبيق لم يتغيّر في هذه الجولة) ✅

- عرض جميع صفحات الإدارة (الرئيسية، الحسابات، توليد المفتاح، المفاتيح، الحظر، السجل) وصفحات العضو (الرئيسية، تفعيل المفتاح، الاختبار، FAQ) وصفحة الحلول ببيانات تجريبية محلية — بلا أخطاء صفحة.
- صفحة الحلول: 42 بطاقة مستوى، فتح المستوى 27 يعرض 13 زر «نسخ الإجابة» والسؤال صحيحًا.
- تصدير CSV (الأعضاء + السجل)، نافذة توليد المفتاح، فحص جاهزية Test (5 نتائج «ناجح»).

### لم يُختبر (بأمانة) ⚠️

- **تشغيل GitHub Actions فعليًا والنشر على GitHub Pages** — لا يوجد وصول إلى المستودع البعيد من بيئة التنفيذ هذه. الـ Workflow والـ YAML وبناء Node 24 تم اختبارها محليًا، لكن أول تشغيل حقيقي سيكون عند رفعك الملفات.
- **عمليات الإدارة الحقيقية على Firebase** (إنشاء/تعديل/حذف مفتاح، حظر/فك حظر، حذف حساب، بث إشعار) — تحتاج كلمة مرور حساب المشرف `ysyy8282@gmail.com` وهي غير متاحة للاختبار. تم فحصها بالقراءة + فحص الأنواع + اختبار العرض ببيانات محلية.
- **استرداد مفتاح حقيقي** من واجهة العضو (يتطلب مفتاحًا يُنشئه المشرف).
- **الفتح على Windows 7 فعليًا** (Chrome 109 / Firefox 115 ESR) — الاختبار تم على Chromium/Linux.
- **إضافة النطاق في Firebase Authorized domains** — إعداد من لوحة Firebase لا يمكن التحقق منه من هنا.

### بيانات اختبار متبقية في Firebase (للتنظيف)

- `qa.deploy.1797438673962@example.com` — ملف `users` متبقٍ (حُذف حساب Auth بعد الاختبار).
- قد توجد ملفات سابقة: `qa.modular.audit.1797437335161@example.com`، `qa.neon.1797089548185@example.com`، وأي حساب/مستند يبدأ بـ `qa.modular.` أو `qa.deploy.` من اختبارات سابقة. احذفها من «إدارة الحسابات» ومن Firebase Authentication (كلها تجريبية ولا تخص مستخدمًا حقيقيًا).

---

## 10) الرجوع إلى النسخة القديمة (بدون أي أوامر)

الرابط نفسه: **https://xxfahdxxf.github.io/neon-cloud/**

1. **Settings → Pages → Build and deployment → Source = Deploy from a branch**.
2. اختر **Branch: `main`** و**Folder: `/docs`** ثم **Save**.
3. انتظر 1–2 دقيقة ثم افتح الموقع بتحديث قوي (**Ctrl+F5**). سيظهر **الموقع السابق كاملًا** لأن `docs/index.html` نسخة مستقلة كاملة منه.
4. للعودة إلى النسخة الجديدة: أعد **Source = GitHub Actions** ثم شغّل الـ Workflow يدويًا (**Actions → Deploy Neon Cloud to GitHub Pages → Run workflow**).

طرق بديلة: إعادة تشغيل (Re-run) لآخر Workflow ناجح قديم من تبويب Actions إن كان موقعك القديم يُنشر بنفس الطريقة؛ أو الاعتماد على `backup/neon-cloud.pre-modularization.html` (نفس النسخة السابقة).

---

## 11) ملاحظات وصيانة

- **إضافة صفحة:** أضف `PageId` في `core/types.ts` → سجّل المسار في `core/router.ts` → أنشئ المكوّن في `pages/` → أضفه في `App.tsx` و`Dashboard.tsx`.
- **إضافة عملية بيانات:** أنشئها في مستودع الميزة المناسب تحت `features/` ولا تستدعِ Firebase من الصفحات.
- **تعديل التصميم:** `styles/components.css` للمكونات المشتركة و`styles/dashboard.css` للهيكل.
- **محتوى الحلول في الواجهة** يمكن قراءته من أدوات المتصفح؛ الحماية الفعلية هي مفتاح الوصول + Firebase + قواعد Firestore، والعلامة المائية للتتبّع فقط.
- **`neon-cloud.html`** يُولّد تلقائيًا بعد كل `npm run build`؛ لا تعدّله يدويًا.
- **ملاحظة عن `TestingPage`:** يحتوي على فرع عرض قديم `mode="solve"` غير مستخدم (فيه إشارة نصية إلى `index2.html`)؛ «حل المنصة» يُعرض دائمًا عبر `QureoPage`، ولا توجد إحالة حيّة إلى `index2.html`. يمكن حذف الفرع القديم لاحقًا لتصغير الحزمة.
- **لا تعدّل `package-lock.json` يدويًا.** عند إضافة اعتمادية جديدة استخدم `npm install <pkg>` ثم ارفع `package.json` و`package-lock.json` معًا.
- **النسخ الاحتياطية:** `backup/neon-cloud.pre-modularization.html` = النسخة الكاملة السابقة من الموقع (ملف واحد). `docs/index.html` نسخة مطابقة لها للرجوع السريع عبر Pages.

---

© 2026 Neon Cloud — جميع الحقوق محفوظة.
