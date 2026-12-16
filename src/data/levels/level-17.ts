import type { QureoLevel } from "./types";

/** المستوى 17 — مراجعة 15–16 */
const level17: QureoLevel = {
  "title": "المستوى 17 — مراجعة 15–16",
  "lessons": [
    {
      "title": "مراجعة المستوى 17",
      "questions": [
        {
          "q": "أدخل: console.log(1 === \"1\");",
          "a": "console.log(1 === \"1\");",
          "code": true
        },
        {
          "q": "أدخل: console.log(Number(\"5\")); console.log(String(10));",
          "a": "console.log(Number(\"5\"));\nconsole.log(String(10));",
          "code": true
        },
        {
          "q": "درجات الحرارة: 10, 15, 13, 16, 14, 12, 17. أخرج القيمة الثالثة.",
          "a": "let tempList = [10, 15, 13, 16, 14, 12, 17];\nconsole.log(tempList[2]);",
          "code": true
        },
        {
          "q": "احسب متوسط درجة الحرارة خلال 6 أيام.",
          "a": "let tempList = [5, 8, 7, 10, 6, 9];\nlet total = 0;\nfor (let i = 0; i < 6; i++) {\n  total = total + tempList[i];\n}\nconsole.log(total / 6);",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: console.log(200 === 20);",
          "a": "false",
          "code": false
        }
      ]
    }
  ]
};

export default level17;
