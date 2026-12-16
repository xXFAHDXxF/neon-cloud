import type { QureoLevel } from "./types";

/** المستوى 42 — مراجعة 40–41 */
const level42: QureoLevel = {
  "title": "المستوى 42 — مراجعة 40–41",
  "lessons": [
    {
      "title": "مراجعة الفصلين 40 و41",
      "questions": [
        {
          "q": "أي مما يلي هو تعريف ثابت؟",
          "a": "const",
          "code": false
        },
        {
          "q": "أعلن season بـ let.",
          "a": "let season = \"spring\";\nconsole.log(\"The current season is \" + season);\nseason = \"summer\";\nconsole.log(\"The next season is \" + season);",
          "code": true
        },
        {
          "q": "أعلن day = 7 باستخدام const.",
          "a": "const day = 7;\nconsole.log(\"One week is \" + day + \" days\");",
          "code": true
        },
        {
          "q": "صحح الكود: weather != \"Rainy\" لطباعة Play soccer.",
          "a": "const weather = \"Cloudy\";\n\nif (weather != \"Rainy\"){\n  console.log(\"Play soccer\");\n}",
          "code": true
        },
        {
          "q": "عدّل الكود لاستخدام while (money < 3800).",
          "a": "let money = 520;\nlet count = 0;\nwhile (money < 3800) {\n  count ++;\n  money += 450;\n}\nconsole.log(\"Save for \" + count + \" times\");",
          "code": true
        }
      ]
    },
    {
      "title": "اختبار منتصف الطريق — 42",
      "questions": [
        {
          "q": "اختر طريقة التعريف لإعادة الإسناد.",
          "a": "let",
          "code": true
        },
        {
          "q": "أعد كتابة الإعلان بشكل صحيح.",
          "a": "let num;\nnum = 3;\nnum = 5;\nconsole.log(num);",
          "code": true
        },
        {
          "q": "اختر التعبير الشرطي: a != 100.",
          "a": "a != 100",
          "code": true
        },
        {
          "q": "اختر الوصف الصحيح لـ while.",
          "a": "while ( condition ) {\n  process;\n}",
          "code": true
        },
        {
          "q": "برنامج while لشراء الوجبات الخفيفة.",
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

export default level42;
