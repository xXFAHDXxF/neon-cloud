import type { QureoLevel } from "./types";

/** المستوى 30 — مراجعة 28–29 */
const level30: QureoLevel = {
  "title": "المستوى 30 — مراجعة 28–29",
  "lessons": [
    {
      "title": "مراجعة 28–29",
      "questions": [
        {
          "q": "for...of على degreeList.",
          "a": "let degreeList = [8, 6, 11, 10, 9, 7, 12];\nfor (let degree of degreeList) {\n  console.log(degree);\n}",
          "code": true
        },
        {
          "q": "for...of على wordList = [tomato, carrot, onion].",
          "a": "let wordList = [\"tomato\", \"carrot\", \"onion\"];\nfor (let word of wordList) {\n  console.log(word);\n}",
          "code": true
        },
        {
          "q": "عدّاد الأسماك الكبيرة (big).",
          "a": "let fish = 50;\nlet big = 0;\nif (fish >= 50) {\n  console.log(\"Big catch!\");\n  big = big + 1;\n  console.log(\"Big fish counter:\" + big);\n}",
          "code": true
        },
        {
          "q": "if متداخل (shop OPEN).",
          "a": "let weather = \"sunny\";\nlet shop = \"OPEN\";\n\nif (weather == \"sunny\") {\n  if (shop == \"OPEN\") {\n    console.log(\"Buy bread and have a picnic\");\n  }\n} else {\n  console.log(\"Lunch at home\");\n}",
          "code": true
        },
        {
          "q": "if متداخل بثلاث مجموعات.",
          "a": "let weather = \"sunny\";\nlet group = \"Group B\";\n\nif (weather == \"sunny\") {\n  if (group == \"Group A\") {\n    console.log(\"Destination is the zoo\");\n  } else if (group == \"Group B\") {\n    console.log(\"Destination is the museum\");\n  } else {\n    console.log(\"Destination is the art museum\");\n  }\n} else {\n  console.log(\"Field trip canceled\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "اختبار منتصف الطريق — 30",
      "questions": [
        {
          "q": "اختر نتيجة إخراج: for (let i = 0; i < numList.length; i++) على [5, 6, 7].",
          "a": "5\n6\n7",
          "code": false
        },
        {
          "q": "for...of على numList.",
          "a": "let numList = [2, 4, 6, 8];\nfor (let num of numList) {\n  console.log(num);\n}",
          "code": true
        },
        {
          "q": "for...of على wordList.",
          "a": "let wordList = [\"Good morning\", \"Good night\", \"Hello\"];\nfor (let word of wordList) {\n  console.log(word);\n}",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: A=500, B=0.",
          "a": "100",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج: weather=sunny, group=B.",
          "a": "Destination is the amusement park",
          "code": false
        },
        {
          "q": "if متداخل (rain + time).",
          "a": "let weather = \"rain\";\nlet time = \"morning\";\n\nif (weather == \"rain\") {\n  if (time == \"morning\") {\n    console.log(\"Let's go to the movie theater\");\n  } else if (time == \"noon\") {\n    console.log(\"Let's go to the library\");\n  } else {\n    console.log(\"Let's stay at home\");\n  }\n} else {\n  console.log(\"Let's go for a walk\");\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level30;
