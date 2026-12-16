import type { QureoLevel } from "./types";

/** المستوى 13 — Math.floor + random */
const level13: QureoLevel = {
  "title": "المستوى 13 — Math.floor + random",
  "lessons": [
    {
      "title": "الدرس الأول — Math + دالة sum",
      "questions": [
        {
          "q": "ما الإخراج عند Math.round(10.4)؟",
          "a": "10",
          "code": false
        },
        {
          "q": "دالة sum تجمع num1 و num2.",
          "a": "function sum(num1, num2) {\n  let result = num1 + num2;\n  return result;\n}",
          "code": true
        },
        {
          "q": "أضف: console.log(sum(10, 20));",
          "a": "function sum(num1, num2) {\n  let result = num1 + num2;\n  return result;\n}\nconsole.log(sum(10, 20));",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — Math.floor",
      "questions": [
        {
          "q": "أدخل: console.log(Math.round(10.5)); console.log(Math.floor(10.5));",
          "a": "console.log(Math.round(10.5));\nconsole.log(Math.floor(10.5));",
          "code": true
        },
        {
          "q": "مرّر 7.8 إلى Math.floor وأخرجها.",
          "a": "console.log(Math.floor(7.8));",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — Math.random",
      "questions": [
        {
          "q": "أدخل: console.log(Math.random());",
          "a": "console.log(Math.random());",
          "code": true
        },
        {
          "q": "الناقص: Math.random() >= 0.5",
          "a": "if (Math.random() >= 0.5) { console.log(\"Lucky today\");} else { console.log(\"Unlucky today\");}",
          "code": true
        },
        {
          "q": "الناقص: Math.floor",
          "a": "console.log(Math.floor(Math.random() * 10));",
          "code": true
        }
      ]
    }
  ]
};

export default level13;
