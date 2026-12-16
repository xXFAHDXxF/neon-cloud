import type { QureoLevel } from "./types";

/** المستوى 11 — مراجعة 9–10 */
const level11: QureoLevel = {
  "title": "المستوى 11 — مراجعة 9–10",
  "lessons": [
    {
      "title": "مراجعة المستوى 11",
      "questions": [
        {
          "q": "أعلن age = 15 و numberOfPeople = 7 واطبق الشرطين (AND).",
          "a": "let age = 15;\nlet numberOfPeople = 7;\nif (age <= 18 && numberOfPeople >= 5) {\n  console.log(\"Student group discount\");\n}",
          "code": true
        },
        {
          "q": "اطبع \"Good morning\" عشر مرات.",
          "a": "for (let i = 0; i < 10; i++) {\n  console.log(\"Good morning\");\n}",
          "code": true
        },
        {
          "q": "اختر البرنامج الذي يعني \"A أو B\".",
          "a": "A || B",
          "code": true
        },
        {
          "q": "اختر البرنامج الصحيح لإضافة 1 إلى i.",
          "a": "i++",
          "code": true
        }
      ]
    }
  ]
};

export default level11;
