# دليل رفع NEON CLOUD إلى GitHub من المتصفح فقط

**خاص بـ Windows 7 — بدون Node.js وبدون Vite وبدون أي أوامر Terminal على جهازك.**

كل عمليات تثبيت الحزم (`npm ci`) والتحقق والبناء (`npm run build`) والنشر تتم تلقائيًا على خوادم **GitHub Actions** (Ubuntu) بمجرد رفعك للملفات.

> ✅ ما تحتاجه فقط: متصفح على Windows 7 (الأفضل **Chrome 109** أو **Firefox 115 ESR** — آخر إصدارين يدعمان Windows 7)، حساب GitHub، وملف `NEON-CLOUD-MODULARIZED.zip`.
> ❌ لا تثبّت Node.js. ❌ لا تثبّت Vite. ❌ لا تشغّل أي أوامر. ❌ لا ترفع مجلد `node_modules` أو `dist`.

---

## 0) ماذا يوجد داخل الحزمة؟

عند فك ضغط `NEON-CLOUD-MODULARIZED.zip` ستحصل على مجلد واحد اسمه **`NEON-CLOUD-MODULARIZED`** وبداخله:

| العنصر | الوصف |
| --- | --- |
| `index.html` | صفحة الدخول (نقطة تشغيل Vite) |
| `package.json` + `package-lock.json` | الاعتماديات والأوامر (تُثبّت في السحابة) |
| `vite.config.js` | إعداد Vite مع `base: '/neon-cloud/'` |
| `tsconfig.json` | إعداد TypeScript |
| `src/` | كل كود المشروع (93 ملفًا: 84 TS/TSX + 9 CSS) |
| `src/data/levels/` | 42 مستوى في 42 ملفًا مستقلًا + `index.ts` + `types.ts` |
| `scripts/` | `emit-single-file.mjs` + `validate-project.mjs` |
| `.github/workflows/deploy.yml` | ملف GitHub Actions للبناء والنشر التلقائي |
| `docs/index.html` | نسخة كاملة من **الموقع السابق** للرجوع إليها عند الحاجة (القسم 12) |
| `backup/` | النسخ الاحتياطية الأصلية قبل إعادة الهيكلة |
| `neon-cloud.html` | نسخة معاينة مستقلة (ناتج بناء) يمكن فتحها بنقرة مزدوجة من جهازك |
| `README.md` | توثيق المشروع |
| `GITHUB-UPLOAD-GUIDE.md` | هذا الدليل |
| `firebase.json` / `firestore.rules` / `.firebaserc` / `.gitignore` | ملفات الإعداد والحماية |

**غير موجود** في الحزمة: `node_modules` و`dist` (يُعاد إنشاؤهما تلقائيًا في GitHub Actions).

---

## ⚠️ ثلاث قواعد ذهبية قبل البدء

1. **لا ترفع المجلد الخارجي `NEON-CLOUD-MODULARIZED` كما هو.** يجب أن يكون `package.json` و`index.html` و`vite.config.js` في **جذر المستودع** مباشرة (أول صفحة تراها عند فتح المستودع).
2. **GitHub يقبل 100 ملف كحد أقصى في عملية الرفع الواحدة من المتصفح.** لذلك سنرفع على دفعتين (القسم 4).
3. **ملفات البدء بنقطة** (`.github` و`.gitignore` و`.firebaserc`) قد لا يرفعها المتصفح عند سحب المجلدات؛ لذلك سننشئها يدويًا من المتصفح بطريقة مضمونة (الأقسام 5 و6).

---

## 1) فتح المستودع

1. افتح المتصفح واذهب إلى: **https://github.com/xxfahdxxf/neon-cloud**
2. سجّل الدخول بحسابك (`xxfahdxxf`).
3. تأكد أن الفرع الحالي هو **`main`**: يظهر اسم الفرع أعلى قائمة الملفات على اليسار. إن لم يكن `main` فاضغط عليه واختر `main`.
4. إن ظهرت لك صفحة المستودع وفارغة أو مختلفة، لا تكمل وأخبرني بما تراه.

> **نسخة احتياطية قبل أي شيء (مستحسن):** اضغط الزر الأخضر **Code ▾** ثم **Download ZIP** واحفظ النسخة الحالية على سطح المكتب. يمكنك أيضًا تنزيل الحزمة الحالية؛ فهي تحتوي أصلًا على `backup/` و`docs/` (النسخة القديمة كاملة).

---

## 2) فك الضغط على Windows 7

1. اضغط بزر الفأرة الأيمن على `NEON-CLOUD-MODULARIZED.zip` ثم **Extract All…** ثم **Extract**.
2. افتح المجلد `NEON-CLOUD-MODULARIZED`.
3. يجب أن ترى داخله مباشرة: `index.html`، `package.json`، `vite.config.js`، `src`، `scripts`، … إلخ.

> للتحقق السريع من أن الملف سليم قبل الرفع: افتح `neon-cloud.html` بنقرة مزدوجة — ستظهر شاشة دخول NEON CLOUD. هذه نسخة معاينة فقط (لا تُستخدم للنشر).

---

## 3) تجهيز إعدادات GitHub (مرة واحدة)

### أ) تفعيل Actions
1. من المستودع: تبويب **Settings**.
2. من القائمة الجانبية: **Actions → General**.
3. في **Actions permissions** اختر **Allow all actions and reusable workflows** ثم **Save**.

### ب) ضبط Pages
1. من **Settings** → **Pages** (في القائمة الجانبية).
2. تحت **Build and deployment → Source** اختر **GitHub Actions** (وليس Deploy from a branch).
3. لا تضبط Branch ولا Folder هنا؛ الـ Workflow هو الذي ينشر.
4. لا تضف Custom domain إلا إذا كان لديك دومين مخصص وتريده.

> **ملاحظة:** إن كان المصدر قديمًا «Deploy from a branch» فسيتوقف ظهور الموقع القديم مؤقتًا حتى أول نشر ناجح (عادة أقل من 3 دقائق). إن حدَثت أي مشكلة فالرجوع متاح في القسم 12.

---

## 4) رفع الملفات إلى المستودع

### الدفعة الأولى: مجلد `src` كاملًا (93 ملفًا)
1. في صفحة المستودع اضغط على الفرع `main` إن لم تكن عليه.
2. اضغط **Add file ▾ → Upload files**.
3. من نافذة الاستكشاف على جهازك: اسحب **مجلد `src`** كاملًا وأفلته داخل منطقة الرفع (Drag files here…).
4. انتظر حتى ينتهي الرفع، وتأكد من ظهور أسماء الملفات بمساراتها الصحيحة مثل `src/main.tsx` و`src/data/levels/level-42.ts`.
5. في الأسفل: اكتب في **Commit changes** الرسالة: `NEON CLOUD — add modular src`، وابقَ على **Commit directly to the main branch**.
6. اضغط **Commit changes** وانتظر إعادة تحميل الصفحة.

> إن لم يسمح المتصفح بسحب المجلد (نادر): استخدم Chrome 109 أو Firefox 115 ESR، أو اسحب بدلًا من ذلك محتويات `src` ملفًا/مجلدًا تلو الآخر (مثل `src/config` و`src/core` …) مع الحفاظ على أسمائها، وتأكد من وجود المسارات الصحيحة بعد الرفع.

### الدفعة الثانية: ملفات الجذر والمجلدات الصغيرة (حوالي 16 ملفًا)
1. مرة أخرى **Add file ▾ → Upload files**.
2. من داخل مجلد `NEON-CLOUD-MODULARIZED` على جهازك اسحب العناصر التالية كلها معًا:
   `index.html` · `package.json` · `package-lock.json` · `vite.config.js` · `tsconfig.json` · `README.md` · `GITHUB-UPLOAD-GUIDE.md` · `firebase.json` · `firestore.rules` · `neon-cloud.html` (اختياري) · مجلد `scripts` · مجلد `docs` · مجلد `backup`.
3. **لا تسحب** المجلد الخارجي نفسه، ولا `.github` ولا `.gitignore` ولا `.firebaserc` (سننشئها في الأقسام التالية؛ إن ظهرت مع السحب تلقائيًا فلا مشكلة).
4. رسالة الـ Commit: `NEON CLOUD — add project config, docs and backup`.
5. اضغط **Commit changes**.

> الحد الأقصى للمتصفح 100 ملف في المرة؛ الدفعتان أقل من ذلك بكثير. لا ترفع `node_modules` أو `dist` إطلاقًا.

---

## 5) إنشاء مجلد `.github/workflows/deploy.yml` (مضمون من المتصفح)

هذه أهم خطوة؛ بدونها لن يعمل النشر التلقائي. GitHub يتيح إنشاء مجلدات بكتابة المسار في خانة اسم الملف.

1. من المستودع: **Add file ▾ → Create new file**.
2. في خانة اسم الملف (بجوار مربع `neon-cloud /`) اكتب بالضبط:

   ```
   .github/workflows/deploy.yml
   ```

   ستتحول الشرطات المائلة تلقائيًا إلى مجلدات متداخلة، ويظهر المسار `.github / workflows / deploy.yml`.
3. الصق في مربع المحتوى الكود التالي كاملًا (لا تغيّر شيئًا):

```yaml
# NEON CLOUD — automatic build & deploy to GitHub Pages
# كل عمليات التثبيت والبناء والنشر تتم هنا على خوادم GitHub (Ubuntu).
# لا حاجة إلى Node.js أو Vite على جهاز المستخدم (يعمل مع Windows 7 أيضًا).
name: Deploy Neon Cloud to GitHub Pages

on:
  push:
    branches: [main, master]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    name: Build (Ubuntu)
    runs-on: ubuntu-latest
    steps:
      - name: Download repository files
        uses: actions/checkout@v7

      - name: Setup Node.js LTS
        uses: actions/setup-node@v7
        with:
          node-version: "24"

      - name: Install dependencies (npm ci)
        run: npm ci

      - name: Validate modules, imports and Pages configuration
        run: npm run validate

      - name: Build production bundle (npm run build)
        run: npm run build

      - name: Verify dist folder exists
        run: |
          set -e
          if [ ! -d dist ]; then
            echo "::error::dist folder was not created by the build"
            exit 1
          fi
          if [ ! -f dist/index.html ]; then
            echo "::error::dist/index.html is missing"
            exit 1
          fi
          echo "dist/index.html size: $(du -h dist/index.html | cut -f1)"
          ls -la dist

      - name: Configure GitHub Pages
        uses: actions/configure-pages@v6

      - name: Upload GitHub Pages artifact (contents of dist only)
        uses: actions/upload-pages-artifact@v5
        with:
          path: dist

  deploy:
    name: Deploy (GitHub Pages)
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

4. انزل لأسفل الصفحة واكتب في **Commit changes**: `NEON CLOUD — add GitHub Actions deploy workflow`.
5. تأكد أن الاختيار على **Commit directly to the main branch** ثم اضغط **Commit changes**.

> **تنبيه:** لا تنشئ الملف باسم `deploy.yml.txt` (لن يعمل). استخدم شاشة «Create new file» أعلاه كما هي. إن كان الملف موجودًا أصلًا من رفعك للمجلدات، افتحه وتأكد أن محتواه هو نفسه؛ لا تنشئ نسخة ثانية.

---

## 6) إنشاء الملفات الصغيرة الناقصة (إن لم تُرفع تلقائيًا)

كرّر الطريقة السابقة (**Add file ▾ → Create new file**) لكل ملف مما يلي فقط إذا لم يكن موجودًا في جذر المستودع:

### `.gitignore`
```
node_modules/
dist/
dist-ssr/
*.local
.env
.env.*
!.env.example
.vscode/*
!.vscode/extensions.json
.DS_Store
Thumbs.db
*.log
firebase-debug.log
.firebase/
NEON-CLOUD-MODULARIZED.zip
NEON-CLOUD-MODULARIZED/
qa-harness.*
qa/
```

### `.firebaserc`
```json
{
  "projects": {
    "default": "neon-cloud-25a57"
  }
}
```

- إن ظهر `deploy.yml` و`.gitignore` و`.firebaserc` موجودة بعد الرفع، فلا حاجة لإعادة إنشائها.
- ملف `.github` يجب أن يكون **مجلدًا** يحتوي على مجلد `workflows` يحتوي على `deploy.yml`.

---

## 7) التحقق من أن كل شيء في مكانه

في الصفحة الرئيسية للمستودع (فرع `main`) يجب أن تظهر العناصر التالية في **جذر المستودع**:

```
.github/            (مجلد)
.gitignore
.firebaserc
GITHUB-UPLOAD-GUIDE.md
README.md
backup/             (اختياري للبناء)
docs/
firebase.json
firestore.rules
index.html
neon-cloud.html     (اختياري)
package-lock.json
package.json
scripts/
src/
tsconfig.json
vite.config.js
```

ثم افتح وتأكد من:

- `src/data/levels/index.ts` و`src/data/levels/level-42.ts` موجودان (عدد ملفات المستويات 42 + `index.ts` + `types.ts`).
- `.github/workflows/deploy.yml` موجود بهذا المسار بالضبط.
- لا يوجد في الجذر مجلد `node_modules` أو `dist`.
- لا توجد ملفات بأسماء مثل `deploy.yml.txt` أو `package (1).json`. إن وجدت ملفًا في مسار خاطئ (مثل `levels/index.ts` في الجذر) احذفه وأعد رفع المجلد الصحيح.

> قد تبقى ملفات قديمة من النسخة السابقة (مثل `index2.html` أو ملفات HTML أخرى)؛ لا مشكلة، فهي لا تدخل في `dist` ولا تُنشر. لا تحذفها الآن إن أردت الاحتفاظ بها.

---

## 8) فتح تبويب Actions ومعرفة نتيجة البناء والنشر

1. من أعلى المستودع اضغط تبويب **Actions**.
2. في القائمة اليسرى ستجد الـ Workflow باسم **Deploy Neon Cloud to GitHub Pages**.
3. بعد كل Commit إلى `main` يبدأ تشغيل جديد تلقائيًا. اضغط على أحدث تشغيل.
4. ستجد وظيفتين (Jobs):
   - **Build (Ubuntu)**
   - **Deploy (GitHub Pages)**

### أ) كيف تعرف أن Build نجح؟
- العلامة تصبح ✅ خضراء بجوار **Build (Ubuntu)**.
- عند فتحها ستكون كل الخطوات بعلامة ✓، وأهمها:
  1. `Download repository files`
  2. `Setup Node.js LTS` (يثبّت Node 24 على خادم GitHub — ليس على جهازك)
  3. `Install dependencies (npm ci)`
  4. `Validate modules, imports and Pages configuration` → تطبع `RESULT: PASSED`
  5. `Build production bundle (npm run build)` → يظهر `dist/index.html` وحجمه
  6. `Verify dist folder exists` → يطبع حجم `dist/index.html`
  7. `Configure GitHub Pages`
  8. `Upload GitHub Pages artifact (contents of dist only)`
- إن ظهرت ❌ حمراء: افتح الخطوة التي فشلت وانسخ أول 10–15 سطرًا من الخطأ وأرسلها لي.

### ب) كيف تعرف أن Deploy نجح؟
- تبدأ وظيفة **Deploy (GitHub Pages)** تلقائيًا بعد نجاح Build.
- عند نجاحها تصبح ✅ خضراء ويظهر رابط الموقع في أعلاها: `https://xxfahdxxf.github.io/neon-cloud/`.
- يمكنك أيضًا مراجعة **Settings → Pages**: ستجد «Your site is live at …» مع آخر نشر.

### ج) تشغيل يدوي بدون رفع ملفات
- **Actions** → اختر **Deploy Neon Cloud to GitHub Pages** → زر **Run workflow ▾** → اختر الفرع `main` → **Run workflow**.
- هذه مفيدة لإعادة النشر بعد أي تعديل في إعدادات Firebase أو Pages.

---

## 9) التحقق من الموقع بعد النشر

1. افتح في المتصفح: **https://xxfahdxxf.github.io/neon-cloud/** (نفس الرابط السابق؛ لم يتغيّر).
2. إن ظهرت صفحة قديمة أو 404: انتظر 1–3 دقائق ثم اضغط **Ctrl + F5** (تحديث قوي) أو جرّب نافذة خاصة.
3. تحقق من:
   - شاشة الدخول بتصميم NEON CLOUD الداكن (Prism Vault) واسم الشعار NEON CLOUD.
   - زر إنشاء حساب والستارة الهولوغرافية تعمل.
   - «نسيت كلمة المرور؟» تفتح الدعم (واتساب + تيليجرام `@FX_MAX7`).
   - تسجيل الدخول بحسابك الحقيقي (المشرف) يعمل، وتظهر لوحة التحكم.
4. تأكد أن الرابط في شريط العنوان هو `https://xxfahdxxf.github.io/neon-cloud/` وليس أي رابط آخر.

> **مهم لـ Firebase:** النطاق `xxfahdxxf.github.io` يجب أن يكون موجودًا في **Firebase Console → Authentication → Settings → Authorized domains**. إن لم يكن، أضفه (هذه الخطوة من لوحة Firebase وليست من الكود).

---

## 10) بعد نجاح أول نشر: تنظيف اختياري

- يمكنك حذف ملفات الموقع القديم غير الضرورية من الجذر (مثل أي HTML قديم لا تستخدمه) — لكن اترك `backup/` و`docs/` إن أردت الرجوع السريع.
- لا تعدّل `package-lock.json` يدويًا أبدًا.
- أي تعديل مستقبلي على الكود: ارفعه إلى `main` وسيتولى Actions البناء والنشر تلقائيًا.

---

## 11) ماذا لو أردت تعديل ملف؟

- من GitHub: افتح الملف → أيقونة القلم ✏️ (**Edit this file**) → عدّل → **Commit changes** (على `main`) → سيبدأ Workflow جديد تلقائيًا (أو شغّله يدويًا من Actions).
- لتعديل محتوى مستوى: `src/data/levels/level-XX.ts` فقط.
- لتعديل الأنماط: `src/styles/*.css`.
- لا تستخدم Notepad لحفظ YAML بسبب المسافات/الامتداد؛ التعديل من متصفح GitHub أضمن.

---

## 12) الرجوع إلى النسخة القديمة إذا ظهرت مشكلة

الرجوع كله من المتصفح، بدون أي أوامر، وبنفس الرابط:

### الطريقة الأسرع (نسخة كاملة جاهزة داخل المشروع)
1. اذهب إلى **Settings → Pages → Build and deployment**.
2. غيّر **Source** من «GitHub Actions» إلى **Deploy from a branch**.
3. اختر **Branch: `main`** ثم **Folder: `/docs`** ثم **Save**.
4. انتظر 1–2 دقيقة ثم افتح الموقع بتحديث قوي (Ctrl+F5). سيظهر **الموقع القديم كاملًا** (النسخة المحفوظة في `docs/index.html`).
5. بعد إصلاح المشكلة والعودة: أعد **Source** إلى **GitHub Actions** ثم شغّل الـ Workflow يدويًا (Run workflow) أو ادفع Commit جديدًا.

> هذه الطريقة تعمل لأن `docs/index.html` نسخة كاملة مستقلة من الموقع السابق، وGitHub Pages يدعم النشر من مجلد `/docs` على فرع `main`.

### طرق احتياطية
- **إعادة نشر نشر قديم عبر Actions** (إن كانت النسخة القديمة تُنشر سابقًا بنفس الطريقة): تبويب **Actions** → ابحث عن آخر تشغيل ناجح **قبل** التحديث → افتحه → **Re-run all jobs**. ثم تأكد أن Pages Source = GitHub Actions.
- **من النسخة الاحتياطية:** يحتوي مجلد `backup/` على `neon-cloud.pre-modularization.html` وهي **النسخة الكاملة السابقة من الموقع** (ملف واحد مستقل)، وهي نفسها الموجودة في `docs/index.html`. إن فُقد `docs/index.html` لأي سبب، ارفع نسخة منه باسم `docs/index.html` من جديد ثم اتبع «الطريقة الأسرع» أعلاه.
- **إن فشل كل شيء:** لا تحذف المستودع؛ أرسل لي لقطة من الخطأ في Actions وسأحدد السبب.

---

## 13) حل المشاكل الشائعة

| المشكلة | السبب المحتمل | الحل |
| --- | --- | --- |
| لا يوجد أي تشغيل في Actions | `deploy.yml` ليس في `.github/workflows/` أو الاسم خاطئ، أو الحساب يرفع على فرع غير `main` | أعد إنشاء الملف من القسم 5 وتأكد من المسار والفرع |
| Workflow لا يبدأ تلقائيًا بعد الـ Commit | Actions معطلة في المستودع | Settings → Actions → General → Allow all actions |
| فشل `npm ci` | `package.json` أو `package-lock.json` مفقود/تالف أو نسخة قديمة | تأكد من رفع الملفين كاملين من الحزمة إلى الجذر |
| فشل `Validate modules…` | ملف ناقص من الرفع (مثلاً مجلد `src` غير كامل) | أعد رفع `src` كاملة كما في القسم 4، واقرأ السطور الحمراء في السجل |
| فشل خطوة `Deploy` / رسالة عن Pages | Pages غير مضبوط على GitHub Actions، أو الحساب لا يملك صلاحية | Settings → Pages → Source = GitHub Actions. إن كان المستودع خاصًا فقد تحتاج Pages على حساب مدفوع (اجعله عامًا) |
| الموقع يعطي 404 | لم يكتمل النشر أو Pages على إعداد قديم | انتظر انتهاء الـ Deploy الأخضر، وتأكد من Settings → Pages، ثم Ctrl+F5 |
| الموقع يفتح لكن التصميم بلا تنسيق أو شاشة بيضاء | غالبًا المصدر القديم «Deploy from a branch» لا يخدم النسخة الجديدة | تأكد أن Pages Source = GitHub Actions ثم أعد تشغيل الـ Workflow |
| تسجيل الدخول لا يعمل على الرابط الجديد | النطاق غير مضاف في Firebase | Firebase Console → Authentication → Settings → Authorized domains → أضف `xxfahdxxf.github.io` |
| «رُفع 101 ملف / Sorry, something went wrong» | تجاوز حد 100 ملف في عملية واحدة | قسّم الرفع إلى دفعات أصغر (مثل مجلدات `src/*` منفصلة) |
| ظهرت ملفات في جذر المستودع بدل داخل `src` | سحب المتصفح لم يحفظ بنية المجلدات | احذف الملفات الخاطئة وأعد رفع مجلد `src` كاملًا (Chrome 109 / Firefox 115 ESR) |
| اسم الملف `deploy.yml.txt` | الحفظ من Notepad | احذفه وأنشئه من GitHub عبر «Create new file» |
| `package.json (1).json` أو ملفات مكررة | تكرار الرفع | احذف النسخ المكررة من واجهة GitHub |

---

## 14) أسئلة سريعة

- **هل أحتاج Node.js أو Vite على Windows 7؟** لا. كل البناء على GitHub (Node 24 LTS على Ubuntu).
- **هل أرفع مجلد `dist`؟** لا. الـ Workflow يبنيه وينشر محتواه فقط.
- **هل يتغيّر رابط الموقع؟** لا. الرابط `https://xxfahdxxf.github.io/neon-cloud/` كما هو لأن `base` في `vite.config.js` مضبوط على `/neon-cloud/`.
- **هل أعدّل شيئًا في Firebase؟** لا. نفس المشروع `neon-cloud-25a57` ونفس المجموعات والحقول. الخطوة الوحيدة المطلوبة من لوحة Firebase (إن لم تكن مضافة) هي إضافة النطاق إلى Authorized domains.
- **أين أرى السجلات إن فشل شيء؟** Actions → التشغيل → الوظيفة الحمراء → الخطوة الحمراء → السطور الأولى من الخطأ.
- **هل يمكنني تنزيل نسخة تعمل على جهازي؟** نعم، افتح `neon-cloud.html` من الحزمة بنقرة مزدوجة (نسخة معاينة مستقلة، تحتاج إنترنت لتسجيل الدخول إلى Firebase).

---

**ملاحظة أخيرة:** أول نجاح للنشر يعني أن المشروع اكتمل فعليًا على GitHub. إن ظهرت أي رسالة حمراء في Actions، أرسل لي اسم الخطوة ونص الخطأ وسأساعدك في إصلاحها دون أن تحتاج إلى تثبيت أي شيء على جهازك.
