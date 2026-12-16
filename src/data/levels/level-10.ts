import type { QureoLevel } from "./types";

/** المستوى العاشر — for loops */
const level10: QureoLevel = {
  "title": "المستوى العاشر — for loops",
  "lessons": [
    {
      "title": "الدرس الأول — && و ||",
      "questions": [
        {
          "q": "أضف السطر الثالث: if (numberOfPeople >= 2 && fee >= 3000) { console.log(\"Free mug\"); }",
          "a": "let numberOfPeople = 2;\nlet fee = 3500;\nif (numberOfPeople >= 2 && fee >= 3000) { console.log(\"Free mug\"); }",
          "code": true
        },
        {
          "q": "أضف else if بعد السطر الخامس.",
          "a": "let numberOfPeople = 2;\nlet fee = 3500;\nif (numberOfPeople >= 2 && fee >= 3000) {\n  console.log(\"Free mug\");\n} else if (numberOfPeople >= 2 || fee >= 3000) {\n  console.log(\"Complimentary cookie\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — أول for loop",
      "questions": [
        {
          "q": "الناقص: (let count = 0; count < 10; count = count + 1)",
          "a": "for (let count = 0; count < 10; count = count + 1)\n{\n  console.log(\"silk\");\n}",
          "code": true
        },
        {
          "q": "اطبع \"deer\" عشر مرات.",
          "a": "for (let count = 0; count < 10; count = count + 1) {\n  console.log(\"deer\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الرابع — count++",
      "questions": [
        {
          "q": "الناقص: i < 10; count++",
          "a": "for (let count = 0; count < 10; count++) {\n  console.log(\"campus\");\n}",
          "code": true
        },
        {
          "q": "أدخل: for (let i = 0; i < 10; i++) { console.log(\"genius\"); }",
          "a": "for (let i = 0; i < 10; i++) { console.log(\"genius\"); }",
          "code": true
        },
        {
          "q": "اطبع \"Red lorry, yellow lorry\" مئة مرة.",
          "a": "for (let i = 0; i < 100; i++) {\n  console.log(\"Red lorry, yellow lorry\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى العاشر",
      "questions": [
        {
          "q": "اختر برنامج for لتكرار العملية 10 مرات.",
          "a": "for (let i=0; i<10; i++) {\n  Specified process\n}",
          "code": true
        },
        {
          "q": "اطبع \"Hello\" 7 مرات باستخدام i++.",
          "a": "for (let i = 0; i < 7; i++ ) {\n  console.log(\"Hello\");\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level10;
