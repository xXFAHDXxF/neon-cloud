import type { QureoLevel } from "./types";

/** المستوى 27 — مراجعة 25–26 */
const level27: QureoLevel = {
  "title": "المستوى 27 — مراجعة 25–26",
  "lessons": [
    {
      "title": "مراجعة الفصلين 25 و26",
      "questions": [
        {
          "q": "احسب 7×7×7×7×7×7×7.",
          "a": "let num = 1;\nfor (let i = 0; i < 7; i++) {\n  num = num * 7;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "احسب 1×2×3×4×5.",
          "a": "let num = 1;\nfor (let i = 1; i <= 5; i++) {\n  num = num * i;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "اضرب 1 إلى 15 على التوالي.",
          "a": "let num = 1;\nfor (let i = 1; i <= 15; i++) {\n  num = num * i;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "ما ناتج: let tempList = [36.2, 36.5, 36.3, 36.8, 36.4]; console.log(tempList[3]);",
          "a": "36.8",
          "code": false
        },
        {
          "q": "أخرج 36.4 من tempList.",
          "a": "let tempList = [36.0, 36.5, 36.3, 36.8, 36.4];\nconsole.log(tempList[4]);",
          "code": true
        },
        {
          "q": "الناقص: tempList.length (مرتين).",
          "a": "let tempList = [36.0, 36.5, 36.3, 36.8, 36.4, 36.9, 36.6, 37.0, 37.1, 36.9, 36.4, 36.6, 36.7, 36.5];\nlet sum = 0;\nfor(let i = 0; i < tempList.length; i++){\n  sum = sum + tempList[i];\n}\nconsole.log(sum / tempList.length);",
          "code": true
        },
        {
          "q": "اطبع \"Be careful!\" إذا حرارة ≥ 37.0.",
          "a": "for (let i = 0; i < tempList.length; i++) {\n  if (tempList[i] >= 37.0) {\n    console.log(\"Be careful!\");\n  }\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة الفهم — 27",
      "questions": [
        {
          "q": "احسب 9×9×9.",
          "a": "let num = 1;\nfor (let i = 0; i < 3; i++) {\n  num = num * 9;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "كيف تتغير i في for (i=1; i<=4; i++)؟",
          "a": "1→2→3→4",
          "code": false
        },
        {
          "q": "احسب 5040÷1÷2÷3÷4÷5.",
          "a": "let num = 5040;\nfor (let i = 1; i <= 5; i++) {\n  num = num / i;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "أخرج 63 من scoreList.",
          "a": "let scoreList = [52, 90, 70, 83, 63, 72, 89];\nconsole.log(scoreList[4]);",
          "code": true
        },
        {
          "q": "اطبع طول scoreList.",
          "a": "let scoreList = [52, 90, 70, 83, 63, 72, 89];\nconsole.log(scoreList.length);",
          "code": true
        },
        {
          "q": "اطبع \"Pass\" للدرجات ≥ 80.",
          "a": "let scoreList = [52, 90, 70, 83, 63, 72, 89];\nfor (let i = 0; i < scoreList.length; i++) {\n  if (scoreList[i] >= 80) {\n    console.log(\"Pass\");\n  }\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level27;
