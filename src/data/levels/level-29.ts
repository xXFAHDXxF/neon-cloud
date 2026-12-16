import type { QureoLevel } from "./types";

/** المستوى 29 — شروط متداخلة */
const level29: QureoLevel = {
  "title": "المستوى 29 — شروط متداخلة",
  "lessons": [
    {
      "title": "الدرس الأول — if / else if / else",
      "questions": [
        {
          "q": "أعلن score = 100، إذا كانت 100 اطبع \"Reward is steak\".",
          "a": "let score = 100;\nif (score == 100) {\n  console.log(\"Reward is steak\");\n}",
          "code": true
        },
        {
          "q": "أضف else if (score >= 80) لطباعة \"Reward is cake\".",
          "a": "let score = 85;\nif (score == 100) {\n  console.log(\"Reward is steak\");\n} else if (score >= 80) {\n  console.log(\"Reward is cake\");\n}",
          "code": true
        },
        {
          "q": "أضف else لطباعة \"No games for a week\".",
          "a": "let score = 62;\nif (score == 100) {\n  console.log(\"Reward is steak\");\n} else if (score >= 80) {\n  console.log(\"Reward is cake\");\n} else {\n  console.log(\"No games for a week\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — عدّاد داخل if",
      "questions": [
        {
          "q": "أعلن fish = 50، إذا ≥ 50 اطبع \"Big catch!\".",
          "a": "let fish = 50;\nif (fish >= 50) {\n  console.log(\"Big catch!\");\n}",
          "code": true
        },
        {
          "q": "أضف count = 0 ثم عدّاد داخل if.",
          "a": "let fish = 50;\nlet count = 0;\nif (fish >= 50) {\n  console.log(\"Big catch!\");\n  count = count + 1;\n  console.log(\"Big fish counter:\" + count);\n}",
          "code": true
        },
        {
          "q": "أعلن fish = 120 و count = 0، اطبع \"Super big catch!\" وعدّاد.",
          "a": "let fish = 120;\nlet count = 0;\nif (fish >= 100) {\n  console.log(\"Super big catch!\");\n  count = count + 1;\n  console.log(\"Super big fish counter:\" + count);\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — شروط نصية",
      "questions": [
        {
          "q": "أعلن weather = \"sunny\"، اطبع Picnic in the park أو Lunch at home.",
          "a": "let weather = \"sunny\";\nif (weather == \"sunny\") {\n  console.log(\"Picnic in the park\");\n} else {\n  console.log(\"Lunch at home\");\n}",
          "code": true
        },
        {
          "q": "أضف shop = \"OPEN\" و if متداخل.",
          "a": "let weather = \"sunny\";\nlet shop = \"OPEN\";\n\nif (weather == \"sunny\") {\n  if (shop == \"OPEN\") {\n    console.log(\"Let's buy bread and go for a picnic\");\n  }\n} else {\n  console.log(\"Lunch at home\");\n}",
          "code": true
        },
        {
          "q": "أضف else داخلي لطباعة apple picnic.",
          "a": "let weather = \"sunny\";\nlet shop = \"CLOSED\";\n\nif (weather == \"sunny\") {\n  if (shop == \"OPEN\") {\n    console.log(\"Let's buy bread and go for a picnic\");\n  } else {\n    console.log(\"Let's buy apple and go for a picnic\");\n  }\n} else {\n  console.log(\"Lunch at home\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الرابع — if متداخل عميق",
      "questions": [
        {
          "q": "أعلن weather = \"sunny\"، اطبع Let's go on the field trip أو Field trip canceled.",
          "a": "let weather = \"sunny\";\nif (weather == \"sunny\") {\n  console.log(\"Let's go on the field trip\");\n} else {\n  console.log(\"Field trip canceled\");\n}",
          "code": true
        },
        {
          "q": "if متداخل (Group A / museum).",
          "a": "let weather = \"sunny\";\nlet group = \"Group A\";\n\nif (weather == \"sunny\") {\n  if (group == \"Group A\") {\n    console.log(\"Destination is the zoo\");\n  } else {\n    console.log(\"Destination is the museum\");\n  }\n} else {\n  console.log(\"Field trip canceled\");\n}",
          "code": true
        },
        {
          "q": "if متداخل بثلاث مجموعات.",
          "a": "let weather = \"sunny\";\nlet group = \"Group C\";\n\nif (weather == \"sunny\") {\n  if (group == \"Group A\") {\n    console.log(\"Destination is the zoo\");\n  } else if (group == \"Group B\") {\n    console.log(\"Destination is the museum\");\n  } else {\n    console.log(\"Destination is the art museum\");\n  }\n} else {\n  console.log(\"Field trip canceled\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 29",
      "questions": [
        {
          "q": "أضف else if (A < B).",
          "a": "let A = 5;\nlet B = 10;\nif (A > B) {\n  console.log(\"A is bigger\");\n} else if (A < B) {\n  console.log(\"B is bigger\");\n}",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: A=500, B=0, if (A >= 1) { B = B + 100; console.log(B); }",
          "a": "100",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج: weather=sunny, group=B.",
          "a": "Destination is the amusement park",
          "code": false
        },
        {
          "q": "if متداخل (shop OPEN).",
          "a": "let weather = \"sunny\";\nlet shop = \"OPEN\";\n\nif (weather == \"sunny\") {\n  if (shop == \"OPEN\") {\n    console.log(\"Go to the shop\");\n  }\n} else {\n  console.log(\"Staying at home\");\n}",
          "code": true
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

export default level29;
