import type { QureoLevel } from "./types";

/** المستوى السابع — else if */
const level07: QureoLevel = {
  "title": "المستوى السابع — else if",
  "lessons": [
    {
      "title": "الدرس الأول — else if أساسي",
      "questions": [
        {
          "q": "أضف السطر الثالث: else if (num == 2){console.log(\"Pair of tickets to the aquarium\");}",
          "a": "let num = 2;\nif (num == 1){console.log(\"New bicycle\");}\nelse if (num == 2){console.log(\"Pair of tickets to the aquarium\");}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — سلاسل else if",
      "questions": [
        {
          "q": "أضف else if لـ num==3 يطبع \"10 bags of potato chips\".",
          "a": "let num = 3;\nif (num == 1){console.log(\"New bicycle\");}\nelse if (num == 2){console.log(\"Pair of tickets to the aquarium\");}\nelse if (num == 3){console.log(\"10 bags of potato chips\");}",
          "code": true
        },
        {
          "q": "أضف else يطبع \"Stickers\" إذا لم يتحقق أي شرط.",
          "a": "let num = 10;\nif (num == 1){console.log(\"New bicycle\");}\nelse if (num == 2){console.log(\"Pair of tickets to the aquarium\");}\nelse if (num == 3){console.log(\"10 bags of potato chips\");}\nelse{console.log(\"Stickers\");}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى السابع",
      "questions": [
        {
          "q": "اختر برنامجًا يقول \"If ~, do A; if not, do B\".",
          "a": "if (conditional){A}\nelse if (conditional){B}",
          "code": true
        },
        {
          "q": "أضف السطر الثالث: else if (num == 2){console.log(\"Two\")};",
          "a": "let num = 2;\nif (num == 1){console.log(\"One\");}\nelse if (num == 2){console.log(\"Two\")};",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: score = 62",
          "a": "Pass",
          "code": false
        }
      ]
    }
  ]
};

export default level07;
