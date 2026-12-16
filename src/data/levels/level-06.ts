import type { QureoLevel } from "./types";

/** المستوى السادس — if / else */
const level06: QureoLevel = {
  "title": "المستوى السادس — if / else",
  "lessons": [
    {
      "title": "الدرس الأول — if / else أساسي",
      "questions": [
        {
          "q": "أعلن science = 100، وإذا كانت 100 اطبع \"Increased allowance!\".",
          "a": "let science = 100;\nif (science == 100){console.log(\"Increased allowance!\");}",
          "code": true
        },
        {
          "q": "أسند 80 إلى science وأضف else لطباعة \"Weeding the garden\".",
          "a": "let science = 80;\nif (science == 100){console.log(\"Increased allowance!\");}\nelse {console.log(\"Weeding the garden\");}",
          "code": true
        },
        {
          "q": "أضف else لطباعة \"No reward\" إذا لم تكن math = 100.",
          "a": "let math = 80;\nif (math == 100){console.log(\"Get reward\");}\nelse {console.log(\"No reward\");}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — قيمتين",
      "questions": [
        {
          "q": "أنشئ برنامج egg للتحقق من 0 وطباعة الرسالة المناسبة.",
          "a": "let egg = 10;\nif (egg == 0){console.log(\"Let's go buy some.\");}\nelse {console.log(\"I still have some.\");}",
          "code": true
        },
        {
          "q": "أعلن num = 777، إذا كانت 777 اطبع lucky وإلا better luck next time.",
          "a": "let num = 777;\nif (num == 777){console.log(\"lucky\");}\nelse {console.log(\"better luck next time\");}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — مقارنات ≤ و ≥",
      "questions": [
        {
          "q": "برنامج math ≤ 50: اطبع \"Add homework\" وإلا \"No homework!\".",
          "a": "let math = 30;\nif (math <= 50){console.log(\"Add homework\");}\nelse {console.log(\"No homework!\");}",
          "code": true
        },
        {
          "q": "الناقص: word >= 70 (pass / fail).",
          "a": "let word = 60;\nif (word >= 70){console.log(\"pass\");}\nelse {console.log(\"fail\");}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الرابع — مقارنات < و >",
      "questions": [
        {
          "q": "الناقص: height > 130 (Can ride / Cannot ride).",
          "a": "let height = 91;\nif (height > 130){console.log(\"Can ride\");}\nelse {console.log(\"Cannot ride\");}",
          "code": true
        },
        {
          "q": "الناقص: height < 80 (Cannot ride / Can ride).",
          "a": "let height = 91;\nif (height < 80){console.log(\"Cannot ride\");}\nelse {console.log(\"Can ride\");}",
          "code": true
        },
        {
          "q": "برنامج age ≤ 16: اطبع \"No entry\" وإلا \"Entry allowed\".",
          "a": "let age = 15;\nif (age <= 16){console.log(\"No entry\");}\nelse {console.log(\"Entry allowed\");}",
          "code": true
        },
        {
          "q": "أعلن age = 15، إذا ≥ 60 اطبع \"Cannot jump\" وإلا \"Can jump\".",
          "a": "let age = 15;\nif (age >= 60){console.log(\"Cannot jump\");}\nelse {console.log(\"Can jump\");}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى السادس",
      "questions": [
        {
          "q": "اختر برنامجًا يقول إذا كان الشرط ~ فافعل A، وإلا فافعل B.",
          "a": "if (conditional){A}\nelse{B}",
          "code": true
        },
        {
          "q": "أعلن num = 5، إذا 10 اطبع Win وإلا Lose.",
          "a": "let num = 5\nif(num == 10){console.log(\"Win\")}\nelse {console.log(\"Lose\")}",
          "code": true
        },
        {
          "q": "اختر التعبير الشرطي \"قيمة المتغيّر num أصغر من أو تساوي 80\".",
          "a": "num <= 80",
          "code": true
        },
        {
          "q": "اختر التعبير الشرطي \"قيمة المتغيّر num أكبر من 30\".",
          "a": "num > 30",
          "code": true
        },
        {
          "q": "الناقص: score >= 60 (Pass أو Fail).",
          "a": "let score = 80;\nif (score >= 60){console.log(\"Pass\");}\nelse {console.log(\"Fail\");}",
          "code": true
        }
      ]
    }
  ]
};

export default level06;
