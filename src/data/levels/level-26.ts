import type { QureoLevel } from "./types";

/** المستوى 26 — المصفوفات 2 */
const level26: QureoLevel = {
  "title": "المستوى 26 — المصفوفات 2",
  "lessons": [
    {
      "title": "المصفوفات والبحث",
      "questions": [
        {
          "q": "ما اسم البرنامج الذي يجمع عدة قيم؟",
          "a": "مصفوفة (Array)",
          "code": false
        },
        {
          "q": "أسند درجات الحرارة 36.2, 36.5, 36.3, 36.8, 36.4 إلى tempList.",
          "a": "let tempList = [36.2, 36.5, 36.3, 36.8, 36.4];",
          "code": true
        },
        {
          "q": "أخرج 36.8 من tempList.",
          "a": "let tempList = [36.2, 36.5, 36.3, 36.8, 36.4];\nconsole.log(tempList[3]);",
          "code": true
        },
        {
          "q": "احسب متوسط 7 أيام.",
          "a": "let tempList = [36.2, 36.5, 36.3, 36.8, 36.4, 36.9, 37.0];\nlet sum = 0;\nfor(let i = 0; i < 7; i++){\n  sum = sum + tempList[i];\n}\nconsole.log(sum / 7);",
          "code": true
        },
        {
          "q": "أكتب حلقة تفحص tempList وتطبع \"Be careful!\" عند ≥ 37.0.",
          "a": "for (let i = 0; i < tempList.length; i++) {\n  if (tempList[i] >= 37.0) {\n    console.log(\"Be careful!\");\n  }\n}",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: console.log(scoreList[2]).",
          "a": "79",
          "code": false
        }
      ]
    }
  ]
};

export default level26;
