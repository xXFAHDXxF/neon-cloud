import type { QureoLevel } from "./types";

/** المستوى 23 — الدوال */
const level23: QureoLevel = {
  "title": "المستوى 23 — الدوال",
  "lessons": [
    {
      "title": "تعريف الدوال",
      "questions": [
        {
          "q": "دالة divide6 تقسّم على 6.",
          "a": "function divide6(total) {\n  let per = total / 6;\n  return per;\n}",
          "code": true
        },
        {
          "q": "أضف: console.log(divide6(72));",
          "a": "function divide6(total) {\n  let per = total / 6;\n  return per;\n}\nconsole.log(divide6(72));",
          "code": true
        },
        {
          "q": "دالة goodMorning بدون معاملات.",
          "a": "function goodMorning() {\n  let greeting = \"Good morning!\";\n  return greeting;\n}\nconsole.log(goodMorning());",
          "code": true
        },
        {
          "q": "دالة sum تجمع num1 و num2.",
          "a": "function sum(num1, num2) {\n  let result = num1 + num2;\n  return result;\n}",
          "code": true
        },
        {
          "q": "أضف استدعاء sum(50, 100).",
          "a": "function sum(num1, num2) {\n  let result = num1 + num2;\n  return result;\n}\nconsole.log(sum(50, 100));",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: calc(50) حيث calc(num)=num+5.",
          "a": "55",
          "code": false
        }
      ]
    }
  ]
};

export default level23;
