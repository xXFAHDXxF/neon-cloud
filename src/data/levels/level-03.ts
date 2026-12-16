import type { QureoLevel } from "./types";

/** المستوى الثالث — المتغيرات */
const level03: QureoLevel = {
  "title": "المستوى الثالث — المتغيرات",
  "lessons": [
    {
      "title": "الدرس الأول — إعلان وعرض المتغيرات",
      "questions": [
        {
          "q": "أنشئ برنامجًا لعرض قيمة المتغيّر fish في وحدة التحكم.",
          "a": "let fish;\nfish = 0;\nfish = fish + 3;\nfish = fish + 7;\nconsole.log(fish);",
          "code": true
        },
        {
          "q": "أنشئ برنامجًا يعرض \"fish\" في وحدة التحكم.",
          "a": "let fish;\nfish = 0;\nfish = fish + 3;\nfish = fish + 7;\nconsole.log(\"fish\");",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — إعلان وإسناد وتراكم",
      "questions": [
        {
          "q": "أعلن fish، أسند 0، ثم fish + 8، ثم fish + 12، واعرض القيمة.",
          "a": "let fish;\nfish = 0;\nfish = fish + 8;\nfish = fish + 12;\nconsole.log(fish);",
          "code": true
        },
        {
          "q": "أعلن apple، أسند 0، ثم 5، ثم 8، واعرض القيمة.",
          "a": "let apple;\napple = 0;\napple = apple + 5;\napple = apple + 8;\nconsole.log(apple);",
          "code": true
        },
        {
          "q": "أعلن allowance، أسند 700، ثم 1500، واعرض القيمة.",
          "a": "let allowance;\nallowance = 700;\nallowance = allowance + 1500;\nconsole.log(allowance);",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى الثالث",
      "questions": [
        {
          "q": "اختر البرنامج الصحيح لإعلان المتغيّر score.",
          "a": "let score;",
          "code": true
        },
        {
          "q": "اختر البرنامج الصحيح لعرض قيمة المتغيّر score.",
          "a": "console.log(score);",
          "code": true
        },
        {
          "q": "أعلن المتغيّر number فقط.",
          "a": "let number",
          "code": true
        },
        {
          "q": "في السطر الثاني، أسند 100 إلى number.",
          "a": "let number;\nnumber = 100",
          "code": true
        },
        {
          "q": "في السطر الثالث، اعرض قيمة number.",
          "a": "let number;\nnumber = 10;\nconsole.log(number)",
          "code": true
        },
        {
          "q": "بعد السطر الثالث، أضف 10 إلى number واعرض القيمة.",
          "a": "let number;\nnumber = 3;\nnumber = number +10\nconsole.log(number)",
          "code": true
        }
      ]
    }
  ]
};

export default level03;
