import type { QureoLevel } from "./types";

/** المستوى 38 — Modulo (باقي القسمة) */
const level38: QureoLevel = {
  "title": "المستوى 38 — Modulo (باقي القسمة)",
  "lessons": [
    {
      "title": "الدرس الأول — القسمة العادية vs الباقي",
      "questions": [
        {
          "q": "الناقص: cookies / 3",
          "a": "let cookies = 20;\nconsole.log(cookies / 3);",
          "code": true
        },
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "الناقص: snacks % 6",
          "a": "let snacks = 35;\nconsole.log(snacks % 6);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — modulo في if",
      "questions": [
        {
          "q": "أخرج باقي members / 6.",
          "a": "let members = 40;\nconsole.log(members % 6);",
          "code": true
        },
        {
          "q": "أضف if (snacks % 3 > 0) لطباعة \"Rick gets it\".",
          "a": "let snacks = 13;\nif (snacks % 3 > 0) {\n  console.log(\"Rick gets it\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — modulo في switch",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "أضف switch (donuts % 3) مع case 0.",
          "a": "let donuts = 20;\n\nswitch (donuts % 3) {\ncase 0:\n  console.log(\"Let's clean up the trash neatly\");\n  break;\n}",
          "code": true
        },
        {
          "q": "أضف case 1 و case 2.",
          "a": "case 1:\n  console.log(\"Give it to Mom\");\n  break;\ncase 2:\n  console.log(\"Give it to Mom and Dad\");\n  break;",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 38",
      "questions": [
        {
          "q": "اختر نتيجة إخراج: console.log(5 % 4);",
          "a": "1",
          "code": false
        },
        {
          "q": "اختر التعبير الشرطي: year يقبل القسمة على 12.",
          "a": "year % 12 == 0",
          "code": true
        },
        {
          "q": "if لطباعة \"Let's eat a hamburger!\" إذا dayCount%7==0.",
          "a": "let dayCount = 14;\n\nif (dayCount % 7 == 0) {\n  console.log(\"Let's eat a hamburger!\");\n}",
          "code": true
        },
        {
          "q": "switch على dayCount%7 (0→burger، 4→steak).",
          "a": "let dayCount = 11;\n\nswitch (dayCount % 7) {\ncase 0:\n  console.log(\"Let's eat a hamburger!\");\n  break;\ncase 4:\n  console.log(\"Let's eat steak!\");\n  break;\n}",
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

export default level38;
