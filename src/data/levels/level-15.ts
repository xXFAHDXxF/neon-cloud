import type { QureoLevel } from "./types";

/** المستوى 15 — الأنواع و == / === */
const level15: QureoLevel = {
  "title": "المستوى 15 — الأنواع و == / ===",
  "lessons": [
    {
      "title": "الدرس الأول — الأرقام والنصوص",
      "questions": [
        {
          "q": "السطر الأول: let fee = 1000;",
          "a": "let fee = 1000;\nif (fee == 1000) {\n  console.log(\"50 codycoins off\");\n}",
          "code": true
        },
        {
          "q": "ما نوع console.log(\"Good morning.\");؟",
          "a": "سلسلة نصية",
          "code": false
        },
        {
          "q": "ما نوع console.log(10);؟",
          "a": "القيمة العددية",
          "code": false
        },
        {
          "q": "أدخل: console.log(typeof 500); console.log(typeof \"500 codycoins\");",
          "a": "console.log(typeof 500);\nconsole.log(typeof \"500 codycoins\");",
          "code": true
        },
        {
          "q": "ما نتيجة console.log(100 == \"100\");؟",
          "a": "true",
          "code": false
        },
        {
          "q": "ما نتيجة console.log(100 === 500);؟",
          "a": "false",
          "code": false
        },
        {
          "q": "أدخل: console.log(Number(\"10\")); console.log(String(500));",
          "a": "console.log(Number(\"10\"));\nconsole.log(String(500));",
          "code": true
        }
      ]
    }
  ]
};

export default level15;
