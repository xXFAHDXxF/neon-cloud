import type { QureoLevel } from "./types";

/** المستوى 12 — Math + الدوال */
const level12: QureoLevel = {
  "title": "المستوى 12 — Math + الدوال",
  "lessons": [
    {
      "title": "الدرس الأول — Math",
      "questions": [
        {
          "q": "النواقص: 9.8 / 10.3 / 9.2",
          "a": "console.log(Math.round(9.8));\nconsole.log(Math.round(10.3));\nconsole.log(Math.round(9.2));",
          "code": true
        },
        {
          "q": "أدخل: console.log(Math.max(5,10,50));",
          "a": "console.log(Math.max(5,10,50));",
          "code": true
        },
        {
          "q": "أدخل: console.log(Math.min(5,10,50));",
          "a": "console.log(Math.min(5,10,50));",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الرابع — أول دالة",
      "questions": [
        {
          "q": "الناقص: function split3(total) { }",
          "a": "function split3(total) { }",
          "code": true
        },
        {
          "q": "أضف: let result = total / 3;",
          "a": "function split3(total) {\n  let result = total / 3;\n  return result;\n}",
          "code": true
        },
        {
          "q": "أضف: console.log(split3(2800));",
          "a": "function split3(total) {\n  let result = total / 3;\n  return result;\n}\nconsole.log(split3(2800));",
          "code": true
        },
        {
          "q": "دالة calc5 تضرب في 5، ثم اطبع calc5(10).",
          "a": "function calc5(num) {\n  let result = num * 5;\n  return result;\n}\nconsole.log(calc5(10));",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 12",
      "questions": [
        {
          "q": "اختر البرنامج الصحيح لإنشاء دالة calc بمعامل num.",
          "a": "function calc(num) { processing }",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: console.log(Math.max(20,40,60));",
          "a": "60",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج: calc(5) حيث result = num * 3.",
          "a": "15",
          "code": false
        },
        {
          "q": "الناقص: calc(3)",
          "a": "function calc(num) {\n  let result = num * 5;\n  return result;\n}\nconsole.log(calc(3));",
          "code": true
        }
      ]
    }
  ]
};

export default level12;
