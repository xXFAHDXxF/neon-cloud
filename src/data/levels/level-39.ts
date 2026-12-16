import type { QureoLevel } from "./types";

/** المستوى 39 — مراجعة 37–38 */
const level39: QureoLevel = {
  "title": "المستوى 39 — مراجعة 37–38",
  "lessons": [
    {
      "title": "مراجعة الدرسين 37 و38",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "switch على bloodType = Unknown.",
          "a": "let bloodType = \"Unknown\";\n\nswitch (bloodType) {\ncase \"A\":\n  console.log(\"Today's fortune is decent\");\n  break;\ncase \"B\":\n  console.log(\"Today's fortune is excellent!\");\n  break;\ndefault:\n  console.log(\"Let's find out your blood type!\");\n  break;\n}",
          "code": true
        },
        {
          "q": "أخرج باقي 20/3 من cookies.",
          "a": "let cookies = 20;\nconsole.log(cookies % 3);",
          "code": true
        },
        {
          "q": "if (cookies % 3 > 0) لطباعة \"Cody gets it\".",
          "a": "let cookies = 20;\nif (cookies % 3 > 0) {\n  console.log(\"Cody gets it\");\n}",
          "code": true
        },
        {
          "q": "switch على orange%3 (0/1/2).",
          "a": "let orange = 85;\n\nswitch (orange % 3) {\ncase 0:\n  console.log(\"They were divided equally\");\n  break;\ncase 1:\n  console.log(\"Give it to Grandma\");\n  break;\ncase 2:\n  console.log(\"Give it to the neighbors\");\n  break;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "اختبار منتصف الطريق — 39",
      "questions": [
        {
          "q": "متى يعمل default؟",
          "a": "عندما لا تتطابق القيمة مع أي من الحالات",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج switch على era = Medieval.",
          "a": "500~1500",
          "code": false
        },
        {
          "q": "switch على letter لـ A و B و C.",
          "a": "let letter = \"B\";\n\nswitch (letter) {\ncase \"A\":\n  console.log(\"Well done!\");\n  break;\ncase \"B\":\n  console.log(\"Keep up the good work\");\n  break;\ncase \"C\":\n  console.log(\"Let's try a little harder\");\n  break;\n}",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: console.log(5 % 4);",
          "a": "1",
          "code": false
        },
        {
          "q": "if لطباعة \"Let's eat a hamburger!\" إذا dayCount%7==0.",
          "a": "let dayCount = 14;\n\nif (dayCount % 7 == 0) {\n  console.log(\"Let's eat a hamburger!\");\n}",
          "code": true
        },
        {
          "q": "switch على number%3 (Group A/B/C).",
          "a": "let number = 20;\n\nswitch (number % 3) {\ncase 0:\n  console.log(\"Group A\");\n  break;\ncase 1:\n  console.log(\"Group B\");\n  break;\ncase 2:\n  console.log(\"Group C\");\n  break;\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level39;
