import type { QureoLevel } from "./types";

/** المستوى الخامس — الشروط (أساسي) */
const level05: QureoLevel = {
  "title": "المستوى الخامس — الشروط (أساسي)",
  "lessons": [
    {
      "title": "الدرس الأول — تصريح وإسناد مختصر",
      "questions": [
        {
          "q": "أعلن fish، أسند 0، واعرض القيمة.",
          "a": "let fish;\nfish = 0;\nconsole.log(fish);",
          "code": true
        },
        {
          "q": "أدخل برنامجك كما يلي: let fish = 0; console.log(fish);",
          "a": "let fish = 0;\nconsole.log(fish);",
          "code": true
        },
        {
          "q": "أعلن apple = 0، أسند apple+10، واعرض القيمة.",
          "a": "let apple = 0;\napple = apple + 10;\nconsole.log(apple);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — if statements",
      "questions": [
        {
          "q": "أدخل الجزء الناقص: if (science == 100)",
          "a": "if (science == 100)",
          "code": true
        },
        {
          "q": "أدخل الجزء الناقص: {console.log(\"Increased allowance!\");}",
          "a": "{console.log(\"Increased allowance!\");}",
          "code": true
        },
        {
          "q": "أنشئ البرنامج كاملًا: science=100 ثم إذا كانت 100 اطبع الرسالة.",
          "a": "let science = 100;\nif (science == 100){console.log(\"Increased allowance!\");}",
          "code": true
        },
        {
          "q": "أعلن math = 100، وإذا كانت 100 اطبع \"Get a reward\".",
          "a": "let math = 100;\nif (math == 100){console.log(\"Get a reward\");}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الرابع — المقارنات",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" بدون تعديل البرنامج.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "هل ينتج true أم false؟ let math = 80; console.log(math == 80);",
          "a": "true",
          "code": false
        }
      ]
    },
    {
      "title": "مراجعة المستوى الخامس",
      "questions": [
        {
          "q": "أعلن num = 5 واطبع قيمته في سطرين.",
          "a": "let num = 5\nconsole.log(num)",
          "code": true
        },
        {
          "q": "اختر برنامجًا يقول: إذا ~، إذن ______.",
          "a": "if (conditional){processing}",
          "code": true
        },
        {
          "q": "اختر عبارة الشرط \"قيمة المتغيّر num تساوي 50\".",
          "a": "num == 50",
          "code": true
        },
        {
          "q": "أعلن num = 100، وإذا كانت 100 اطبع \"Correct\".",
          "a": "let num = 100\nif (num == 100){console.log(\"Correct\")};",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: let num = 200; console.log(num == 100).",
          "a": "false",
          "code": false
        }
      ]
    }
  ]
};

export default level05;
