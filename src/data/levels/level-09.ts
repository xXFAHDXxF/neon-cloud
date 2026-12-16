import type { QureoLevel } from "./types";

/** المستوى التاسع — && و || */
const level09: QureoLevel = {
  "title": "المستوى التاسع — && و ||",
  "lessons": [
    {
      "title": "الدرس الأول — العامل &&",
      "questions": [
        {
          "q": "الناقص: numberOfPeople >= 2 && fee >= 3000",
          "a": "let numberOfPeople = 3;\nlet fee = 3500;\nif (numberOfPeople >= 2 && fee >= 3000){console.log(\"20% off\");}",
          "code": true
        },
        {
          "q": "ماذا تُسمّى علامة \"&\"؟",
          "a": "ampersand",
          "code": false
        },
        {
          "q": "ماذا تُسمّى علامة \"|\"؟",
          "a": "Vertical bar",
          "code": false
        },
        {
          "q": "أعلن age = 15، اطبع \"30% off\" إذا كانت ≤12 أو ≥65.",
          "a": "let age = 15;\nif (age <= 12 || age >= 65){console.log(\"30% off\");}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى التاسع",
      "questions": [
        {
          "q": "اختر برنامجًا يعني \"A and B\".",
          "a": "A && B",
          "code": true
        },
        {
          "q": "اختر برنامجًا يعني \"A or B\".",
          "a": "A || B",
          "code": true
        },
        {
          "q": "الناقص: a == 5 || b == 10",
          "a": "let a = 5;\nlet b = 10;\nif (a == 5 || b == 10){console.log(\"Condition met\");}",
          "code": true
        },
        {
          "q": "الناقص: a >= 2 && b >= 3",
          "a": "let a = 4;\nlet b = 3;\nif (a >= 2 && b >= 3){console.log(\"Condition met\");}",
          "code": true
        }
      ]
    }
  ]
};

export default level09;
