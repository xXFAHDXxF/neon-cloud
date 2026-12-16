import type { QureoLevel } from "./types";

/** المستوى 22 — التكرار 2 */
const level22: QureoLevel = {
  "title": "المستوى 22 — التكرار 2",
  "lessons": [
    {
      "title": "for و if",
      "questions": [
        {
          "q": "الناقص: for ( let i = 0; i < 3; i++ )",
          "a": "for ( let i = 0; i < 3; i++ ) {\n  console.log(\"She sells seashells by the seashore.\");\n}",
          "code": true
        },
        {
          "q": "اطبع silk عشر مرات.",
          "a": "for ( let i = 0; i < 10; i++ ) {\n  console.log(\"silk\");\n}",
          "code": true
        },
        {
          "q": "اطبع sit-up 5 مرات.",
          "a": "for (let i = 0; i < 5; i++) {\n  console.log(\"sit-up\");\n}",
          "code": true
        },
        {
          "q": "أضف if (i == 2) لطباعة running.",
          "a": "for (let i = 0; i < 5; i++) {\n  console.log(\"sit-up\");\n  if (i == 2) {\n    console.log(\"running\");\n  }\n}",
          "code": true
        },
        {
          "q": "اختر إعادة كتابة i = i + 2.",
          "a": "i += 2",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: num داخل for خارج.",
          "a": "ينتج عنه خطأ",
          "code": false
        }
      ]
    }
  ]
};

export default level22;
