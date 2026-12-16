import type { QureoLevel } from "./types";

/** المستوى الرابع — مراجعة 1–3 */
const level04: QureoLevel = {
  "title": "المستوى الرابع — مراجعة 1–3",
  "lessons": [
    {
      "title": "الدرس الأول — مراجعة من 1 إلى 3",
      "questions": [
        {
          "q": "اكتب الجملة Write the program on the line below. كتعليق ثم اطبع \"Good evening\".",
          "a": "//Write the program on the line below.\nconsole.log(\"Good evening\");",
          "code": true
        },
        {
          "q": "اطبع \"Bread and coffee for 350 codycoins\".",
          "a": "console.log(\"Bread and coffee for \" + (200 + 150) + \" codycoins\");",
          "code": true
        },
        {
          "q": "أعلن num، أسند 2، ثم num+8، واعرض القيمة.",
          "a": "let num;\nnum = 2;\nnum = num + 8;\nconsole.log(num);",
          "code": true
        }
      ]
    },
    {
      "title": "اختبار المستوى الرابع",
      "questions": [
        {
          "q": "اختر البرنامج الصحيح لإخراج \"Hello\".",
          "a": "console.log(\"Hello\");",
          "code": true
        },
        {
          "q": "غيّر \"Leave this text.\" إلى تعليق.",
          "a": "//Leave this text.\nconsole.log(\"Make the first line a comment.\");",
          "code": true
        },
        {
          "q": "اختر البرنامج الصحيح لحساب 5+7.",
          "a": "console.log(5 + 7);",
          "code": true
        },
        {
          "q": "اختر الرمز الصحيح للضرب.",
          "a": "*",
          "code": false
        },
        {
          "q": "اجعل الحاسوب يحسب 3*5 ويُخرج \"The answer is 15.\"",
          "a": "console.log(\"The answer is \" + ( 3 * 5) + \".\");",
          "code": true
        },
        {
          "q": "اختر التصريح الصحيح للمتغير number.",
          "a": "let number;",
          "code": true
        },
        {
          "q": "أعلن num، أسند 5، واعرض القيمة.",
          "a": "let num\nnum = 5\nconsole.log(num)",
          "code": true
        }
      ]
    }
  ]
};

export default level04;
