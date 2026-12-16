import type { QureoLevel } from "./types";

/** المستوى 33 — مراجعة 31–32 */
const level33: QureoLevel = {
  "title": "المستوى 33 — مراجعة 31–32",
  "lessons": [
    {
      "title": "مراجعة الفصلين 31 و32",
      "questions": [
        {
          "q": "دالة sum بثلاث وسائط.",
          "a": "function sum(freestyle, breaststroke, backstroke) {\n  let result = freestyle + breaststroke + backstroke;\n  return result;\n}",
          "code": true
        },
        {
          "q": "أضف teamRed = sum(39.5, 60.5, 58.5).",
          "a": "let teamRed = sum(39.5, 60.5, 58.5);\nconsole.log(teamRed);",
          "code": true
        },
        {
          "q": "أضف teamBlue و teamGreen.",
          "a": "let teamBlue = sum(40, 62, 58);\nconsole.log(teamBlue);\nlet teamGreen = sum(41, 59.5, 60);\nconsole.log(teamGreen);",
          "code": true
        },
        {
          "q": "الناقص: Math.min(teamRed, teamBlue, teamGreen)",
          "a": "console.log(\"The fastest time is\" + Math.min(teamRed, teamBlue, teamGreen));",
          "code": true
        },
        {
          "q": "الناقص: let day of volunteerList",
          "a": "for (let day of volunteerList) {\n  console.log(day);\n}",
          "code": true
        },
        {
          "q": "عدّاد Yes في volunteerList.",
          "a": "let count = 0;\nfor (let day of volunteerList) {\n  if (day == \"Yes\") {\n    count++;\n  }\n}\nconsole.log(count);",
          "code": true
        },
        {
          "q": "if/else للطقس.",
          "a": "let weather = \"sunny\";\nif (weather == \"sunny\") {\n  console.log(\"exercise\");\n} else {\n  console.log(\"read a book\");\n}",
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
      "title": "اختبار منتصف الطريق — 33",
      "questions": [
        {
          "q": "اختر البرنامج الصحيح لتمرير 3, 5, 10 إلى calc3.",
          "a": "console.log(calc3(3, 5, 10));",
          "code": true
        },
        {
          "q": "أعلن num1 = calc3(5, 10, 15).",
          "a": "let num1 = calc3(5, 10, 15);\nconsole.log(num1);",
          "code": true
        },
        {
          "q": "أضف num2 = calc3(4, 4, 4).",
          "a": "let num2 = calc3(4, 4, 4);\nconsole.log(num2);",
          "code": true
        },
        {
          "q": "اختر البرنامج الذي يعرض أصغر قيمة من num1, num2, num3.",
          "a": "console.log(Math.min(num1, num2, num3));",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: for...of مع if (score >= 80).",
          "a": "80\n88\n92",
          "code": false
        },
        {
          "q": "اطبع القيم ≥ 150 من heightList.",
          "a": "for (let height of heightList) {\n  if (height >= 150) {\n    console.log(height);\n  }\n}",
          "code": true
        },
        {
          "q": "العبارة الخاطئة عن المخطط الانسيابي.",
          "a": "إذا كان عمرك 12 سنة أو أكثر وكان طولك 140 سم أو أكثر، يمكنك الركوب بمفردك.",
          "code": false
        }
      ]
    }
  ]
};

export default level33;
