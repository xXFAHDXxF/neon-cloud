import type { QureoLevel } from "./types";

/** المستوى 32 — المخطط الانسيابي */
const level32: QureoLevel = {
  "title": "المستوى 32 — المخطط الانسيابي",
  "lessons": [
    {
      "title": "الدرس الأول — for...of مع عدّاد",
      "questions": [
        {
          "q": "الناقص: let day of volunteerList",
          "a": "let volunteerList = [\"Yes\", \"No\", \"Yes\", \"Yes\", \"Yes\", \"Yes\", \"No\", \"No\", \"Yes\", \"Yes\", \"Yes\", \"No\", \"Yes\", \"No\"];\nfor (let day of volunteerList) {\n  console.log(day);\n}",
          "code": true
        },
        {
          "q": "عدّاد \"Yes\" في المصفوفة.",
          "a": "let volunteerList = [\"Yes\", \"No\", \"Yes\", \"Yes\", \"Yes\", \"Yes\", \"No\", \"No\", \"Yes\", \"Yes\", \"Yes\", \"No\", \"Yes\", \"No\"];\nlet count = 0;\nfor (let day of volunteerList) {\n  if (day == \"Yes\") {\n    count++;\n  }\n}\nconsole.log(count);",
          "code": true
        },
        {
          "q": "عدّاد \"No\" في المصفوفة.",
          "a": "let count = 0;\nfor (let day of volunteerList) {\n  if (day == \"No\") {\n    count++;\n  }\n}\nconsole.log(count);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — if / else / nested",
      "questions": [
        {
          "q": "if/else للشطيرة.",
          "a": "let sandwichType = \"strawberry jam\";\nif (sandwichType == \"savory\") {\n  console.log(\"Check what's inside the sandwich\");\n} else {\n  console.log(\"Eat strawberry jam sandwich\");\n}",
          "code": true
        },
        {
          "q": "if متداخل للشطيرة.",
          "a": "let sandwichType = \"savory\";\nlet savory = \"tuna\";\nif (sandwichType == \"savory\") {\n  if (savory == \"tuna\") {\n    console.log(\"Exchange with Cody\");\n  } else {\n    console.log(\"Eat ham sandwich\");\n  }\n} else {\n  console.log(\"Eat strawberry jam sandwich\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 32",
      "questions": [
        {
          "q": "الناقص: let score of scoreList",
          "a": "let scoreList = [70, 80, 66, 88, 92];\nfor (let score of scoreList) {\n  console.log(score);\n}",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: for...of مع if (score >= 80).",
          "a": "80\n88\n92",
          "code": false
        },
        {
          "q": "اطبع القيم ≥ 150 من heightList.",
          "a": "let heightList = [154, 138, 140, 180, 170];\n\nfor (let height of heightList) {\n  if (height >= 150) {\n    console.log(height);\n  }\n}",
          "code": true
        },
        {
          "q": "العبارة الخاطئة عن المخطط الانسيابي.",
          "a": "إذا كان طولك 140 سم أو أكثر، يمكنك الركوب بمفردك.",
          "code": false
        },
        {
          "q": "if متداخل (height + age).",
          "a": "let height = 148;\nlet age = 14;\n\nif (height >= 140) {\n  if (age >= 12) {\n    console.log(\"You can ride alone\");\n  } else {\n    console.log(\"Please ride with someone who is 18 years or older\");\n  }\n} else {\n  console.log(\"You cannot ride\");\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level32;
