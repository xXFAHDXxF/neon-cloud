import type { QureoLevel } from "./types";

/** المستوى 41 — while loops */
const level41: QureoLevel = {
  "title": "المستوى 41 — while loops",
  "lessons": [
    {
      "title": "الدرس الثاني — while أساسي",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "الناقص: while و money > comics",
          "a": "let money = 7500;\nconst comics = 425;\nwhile (money > comics) {\n  money = money - comics;\n  console.log(money);\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — while للادخار",
      "questions": [
        {
          "q": "ماذا يجب أن نأكل؟",
          "a": "هامبرغر",
          "code": false
        },
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "عدّل الكود لاستخدام while (money < 3800).",
          "a": "let money = 520;\nlet count = 0;\nwhile (money < 3800) {\n  count ++;\n  money += 450;\n}\nconsole.log(\"Save for \" + count + \" times\");",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 41",
      "questions": [
        {
          "q": "اطبع Programming 3 مرات باستخدام for.",
          "a": "for (let i = 0; i < 3; i++) {\n  console.log(\"Programming\");\n}",
          "code": true
        },
        {
          "q": "اختر الوصف الصحيح لـ while.",
          "a": "while ( condition ) {\n  process;\n}",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: while (numA < numB) مع numA=0, numB=3.",
          "a": "0\n1\n2",
          "code": false
        },
        {
          "q": "برنامج while لطرح price من money.",
          "a": "let money = 1000;\nconst snacks = 230;\nwhile (money > snacks) {\n  money = money - snacks;\n  console.log(money);\n}",
          "code": true
        },
        {
          "q": "برنامج while للادخار حتى 4000.",
          "a": "let money = 600;\nlet month = 0;\nwhile (money < 4000) {\n  month ++;\n  money += 800;\n}\nconsole.log(\"Save for \" + month + \" months\");",
          "code": true
        }
      ]
    }
  ]
};

export default level41;
