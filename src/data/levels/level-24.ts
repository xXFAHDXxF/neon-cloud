import type { QureoLevel } from "./types";

/** المستوى 24 — مراجعة 21–23 */
const level24: QureoLevel = {
  "title": "المستوى 24 — مراجعة 21–23",
  "lessons": [
    {
      "title": "مراجعة الدروس 21–23",
      "questions": [
        {
          "q": "أعلن score = 82 مع الشروط الثلاثة.",
          "a": "let score = 82;\nif (score == 100) {\n  console.log(\"Perfect Score\");\n} else if (score >= 75) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Retest\");\n}",
          "code": true
        },
        {
          "q": "هل ينتج خطأ؟ prize داخل if.",
          "a": "ينتج عنه خطأ",
          "code": false
        },
        {
          "q": "هل ينتج خطأ؟ for loop فقط.",
          "a": "لا ينتج عنه خطأ",
          "code": false
        },
        {
          "q": "هل ينتج خطأ؟ result خارج الدالة.",
          "a": "ينتج عنه خطأ",
          "code": false
        },
        {
          "q": "if متداخل بدون &&: Test Passed / Trophy Acquired.",
          "a": "let score = 90;\nlet rank = 1;\nif (score >= 80) {\n  console.log(\"Test Passed\");\n  if (rank == 1) {\n    console.log(\"Trophy Acquired\");\n  }\n}",
          "code": true
        },
        {
          "q": "اطبع Apple, Apple, Banana, Apple (for مع if i==1).",
          "a": "for (let i = 0; i < 3; i++) {\n  console.log(\"Apple\");\n  if (i == 1) {\n    console.log(\"Banana\");\n  }\n}",
          "code": true
        },
        {
          "q": "دالة goodNight بلا معاملات.",
          "a": "function goodNight(){\n  let greeting = \"Good night!\";\n  return greeting;\n}\nconsole.log(goodNight());",
          "code": true
        },
        {
          "q": "دالة calc بمعاملين تضرب.",
          "a": "function calc(num1, num2) {\n  let result = num1 * num2;\n  return result;\n}\nconsole.log(calc(55, 75));",
          "code": true
        }
      ]
    },
    {
      "title": "اختبار منتصف الطريق — 24",
      "questions": [
        {
          "q": "أضف else if (A < B).",
          "a": "let A = 5\nlet B = 10\nif (A > B) {\n  console.log(\"A is larger\");\n} else if (A < B) {\n  console.log(\"B is larger\");\n}",
          "code": true
        },
        {
          "q": "اختر عامل AND.",
          "a": "&&",
          "code": false
        },
        {
          "q": "if متداخل بدون && لطباعة النتيجتين.",
          "a": "let science = 100;\nlet math = 100;\nif (science == 100) {\n  console.log(\"Science is 100 points\");\n  if (math == 100) {\n    console.log(\"Science and Math are 100 points\");\n  }\n}",
          "code": true
        },
        {
          "q": "اطبع Good morning 7 مرات.",
          "a": "for (let i=0 ; i < 7 ; i++){\n  console.log(\"Good morning\");\n}",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: num داخل for خارج.",
          "a": "ينتج عنه خطأ",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج: for مع if (i==2) لطباعة 1.",
          "a": "00010",
          "code": false
        },
        {
          "q": "اختر إعادة كتابة i = i + 5.",
          "a": "i += 5",
          "code": true
        },
        {
          "q": "استدعِ divide3(12345).",
          "a": "function divide3(num) {\n  let result = num / 3;\n  return result;\n}\nconsole.log(divide3(12345));",
          "code": true
        },
        {
          "q": "دالة move بدون معاملات.",
          "a": "function move() {\n  Program to Run\n}",
          "code": true
        },
        {
          "q": "دالة mul بمعاملين، ومرر 9 و 7.",
          "a": "function mul(num1,num2) {\n  let result = num1 * num2;\n  return result;\n}\nconsole.log(mul(9,7));",
          "code": true
        }
      ]
    }
  ]
};

export default level24;
