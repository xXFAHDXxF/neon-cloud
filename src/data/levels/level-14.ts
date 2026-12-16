import type { QureoLevel } from "./types";

/** المستوى 14 — مراجعة 12–13 */
const level14: QureoLevel = {
  "title": "المستوى 14 — مراجعة 12–13",
  "lessons": [
    {
      "title": "مراجعة المستوى 14",
      "questions": [
        {
          "q": "قرّب 5.7 باستخدام Math.round.",
          "a": "console.log( Math.round(5.7));",
          "code": true
        },
        {
          "q": "مرّر 5.5 إلى Math.round ثم Math.floor.",
          "a": "console.log(Math.round(5.5));\nconsole.log(Math.floor(5.5));",
          "code": true
        },
        {
          "q": "دالة split4 تقسّم على 4 ومرّر 1200.",
          "a": "function split4(total) {\n  let result = total / 4;\n  return result;\n}\nconsole.log(split4(1200));",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: console.log(Math.floor(12.8));",
          "a": "12",
          "code": false
        }
      ]
    }
  ]
};

export default level14;
