import type { QureoLevel } from "./types";

/** المستوى 40 — const / !=  */
const level40: QureoLevel = {
  "title": "المستوى 40 — const / != ",
  "lessons": [
    {
      "title": "الدرس الأول — let vs const",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "الناقص: let",
          "a": "let num = 3;\nnum = 5;\nconsole.log(num);",
          "code": true
        },
        {
          "q": "الناقص: const",
          "a": "const num = 3;\nnum = 5;\nconsole.log(num);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — const في التطبيق",
      "questions": [
        {
          "q": "أي مما يلي هو تعريف ثابت؟",
          "a": "const",
          "code": false
        },
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "الناقص: const day = 7;",
          "a": "const day = 7;\nconsole.log(\"One week is \" + day + \" days\");",
          "code": true
        },
        {
          "q": "الناقص: let day = 30;",
          "a": "let day = 30;\nconsole.log(\"September has \" + day + \" days\");\nday = 31;\nconsole.log(\"October has \" + day + \" days\");",
          "code": true
        },
        {
          "q": "الناقص: const myBirthday = \"September 1st\";",
          "a": "const myBirthday = \"September 1st\";\nconsole.log(\"My birthday is \" + myBirthday);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — != (عدم المساواة)",
      "questions": [
        {
          "q": "صحح الكود بـ != لطباعة Play soccer.",
          "a": "const weather = \"Cloudy\";\n\nif (weather != \"Rainy\"){\n  console.log(\"Play soccer\");\n}",
          "code": true
        },
        {
          "q": "صحح بـ != لطباعة \"Aim for a perfect score!\".",
          "a": "const myScore = 90;\n\nif (myScore != 100){\n  console.log(\"Aim for a perfect score!\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 40",
      "questions": [
        {
          "q": "اكتب تعبير الشرط answer1 != answer2.",
          "a": "const answer1 = 1023;\nconst answer2 = 1024;\n\nif (answer1 != answer2) {\n  console.log(\"Let's review once more!\");\n}",
          "code": true
        },
        {
          "q": "اختر طريقة الإعلان لإعادة الإسناد.",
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
          "q": "اكتب التعبير الشرطي answer1 != answer2.",
          "a": "if (answer1 != answer2) {\n  console.log(\"Let's review once more!\");\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level40;
