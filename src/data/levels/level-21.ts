import type { QureoLevel } from "./types";

/** المستوى 21 — الشروط المتقدمة */
const level21: QureoLevel = {
  "title": "المستوى 21 — الشروط المتقدمة",
  "lessons": [
    {
      "title": "if / else if / else",
      "questions": [
        {
          "q": "أعلن science = 100، إذا كانت 100 اطبع \"Reward: steak\".",
          "a": "let science = 100;\nif (science == 100) {\n  console.log(\"Reward: steak\");\n}",
          "code": true
        },
        {
          "q": "أضف else if و else بعد السطر الرابع.",
          "a": "let science = 80;\nif (science == 100) {\n  console.log(\"Reward: steak\");\n} else if ( science >= 80 ){\n  console.log(\"Reward: ice cream\");\n} else {\n  console.log(\"No games for 1 week.\");\n}",
          "code": true
        },
        {
          "q": "الناقص: numberOfPeople >= 3 && total == 3333",
          "a": "let numberOfPeople = 3;\nlet total = 3333;\nif (numberOfPeople >= 3 && total == 3333) {\n  console.log(\"30% discount\");\n}",
          "code": true
        },
        {
          "q": "الناقص: numberOfPeople >= 10 || total >= 12000",
          "a": "let numberOfPeople = 4;\nlet total = 13500;\nif (numberOfPeople >= 10 || total >= 12000) {\n  console.log(\"Small Gift Present\");\n}",
          "code": true
        },
        {
          "q": "if متداخل: Test Passed ثم Trophy Acquired.",
          "a": "let score = 90;\nlet rank = 1;\nif (score >= 80) {\n  console.log(\"Test Passed\");\n  if (rank == 1) {\n    console.log(\"Trophy Acquired\");\n  }\n}",
          "code": true
        },
        {
          "q": "أضف fishCaught = 27 و if متداخل للتحقق من ≥ 30.",
          "a": "let rank = 1;\nlet fishCaught = 27;\nif (rank == 1) {\n  console.log(\"Regional Champion\");\n  if (fishCaught >= 30) {\n    console.log(\"New Tournament Record\");\n  }\n}",
          "code": true
        },
        {
          "q": "هل ينتج خطأ؟ bonus معلن داخل if.",
          "a": "ينتج عنه خطأ",
          "code": false
        }
      ]
    }
  ]
};

export default level21;
