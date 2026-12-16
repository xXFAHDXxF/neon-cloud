import type { QureoLevel } from "./types";

/** المستوى 37 — switch */
const level37: QureoLevel = {
  "title": "المستوى 37 — switch",
  "lessons": [
    {
      "title": "الدرس الأول — if / else if (تمهيد)",
      "questions": [
        {
          "q": "أضف if (bloodType == \"A\").",
          "a": "let bloodType = \"A\";\n\nif (bloodType == \"A\") {\n  console.log(\"Today's fortune is decent\");\n}",
          "code": true
        },
        {
          "q": "أضف else if لـ B و O و AB.",
          "a": "let bloodType = \"B\";\n\nif (bloodType == \"A\") {\n  console.log(\"Today's fortune is decent\");\n} else if (bloodType == \"B\") {\n  console.log(\"Today's fortune is excellent!\");\n} else if (bloodType == \"O\") {\n  console.log(\"Today's fortune looks good!\");\n} else if (bloodType == \"AB\") {\n  console.log(\"Today's fortune might not be so good...\");\n}",
          "code": true
        },
        {
          "q": "أضف else نهائي.",
          "a": "let bloodType = \"Unknown\";\n\nif (bloodType == \"A\") {\n  console.log(\"Today's fortune is decent\");\n} else if (bloodType == \"B\") {\n  console.log(\"Today's fortune is excellent!\");\n} else if (bloodType == \"O\") {\n  console.log(\"Today's fortune looks good!\");\n} else if (bloodType == \"AB\") {\n  console.log(\"Today's fortune might not be so good...\");\n} else {\n  console.log(\"Let's find out your blood type!\");\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — مقدمة switch",
      "questions": [
        {
          "q": "الناقص: switch / case / break",
          "a": "let bloodType = \"B\";\n\nswitch (bloodType) {\ncase \"A\":\n  console.log(\"Today's fortune is decent\");\n  break;\ncase \"B\":\n  console.log(\"Today's fortune is excellent!\");\n  break;\ncase \"O\":\n  console.log(\"Today's fortune looks good!\");\n  break;\ncase \"AB\":\n  console.log(\"Today's fortune might not be so good...\");\n  break;\ndefault:\n  console.log(\"Let's find out your blood type!\");\n  break;\n}",
          "code": true
        },
        {
          "q": "الناقص: default و break.",
          "a": "let bloodType = \"C\";\n\nswitch (bloodType) {\ncase \"A\":\n  console.log(\"Today's fortune is decent\");\n  break;\ndefault:\n  console.log(\"Let's find out your blood type!\");\n  break;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — switch عملي",
      "questions": [
        {
          "q": "switch على حالة A فقط.",
          "a": "let bloodType = \"A\";\n\nswitch (bloodType) {\ncase \"A\":\n  console.log(\"Today's fortune is decent\");\n  break;\n}",
          "code": true
        },
        {
          "q": "أضف case B.",
          "a": "case \"B\":\n  console.log(\"Today's fortune is excellent!\");\n  break;",
          "code": true
        },
        {
          "q": "أضف case O و case AB.",
          "a": "case \"O\":\n  console.log(\"Today's fortune looks good!\");\n  break;\ncase \"AB\":\n  console.log(\"Today's fortune might not be so good...\");\n  break;",
          "code": true
        },
        {
          "q": "أضف default.",
          "a": "default:\n  console.log(\"Let's find out your blood type!\");\n  break;",
          "code": true
        },
        {
          "q": "الناقص: switch / day / case / break / case / break / default / break",
          "a": "let day = \"Sunday\";\n\nswitch (day) {\ncase \"Saturday\":\n  console.log(\"Go to lessons\");\n  break;\ncase \"Sunday\":\n  console.log(\"Go shopping\");\n  break;\ndefault:\n  console.log(\"Go to school\");\n  break;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 37",
      "questions": [
        {
          "q": "أضف else if (color == \"blue\") و else if (color == \"green\").",
          "a": "let color = \"green\";\n\nif (color == \"red\") {\n  console.log(\"Red\");\n} else if (color == \"blue\") {\n  console.log(\"Blue\");\n} else if (color == \"green\") {\n  console.log(\"Green\");\n}",
          "code": true
        },
        {
          "q": "متى يعمل قسم default في switch؟",
          "a": "عندما لا تتطابق القيمة مع أيٍّ من الحالات (cases)",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج: switch على era = Medieval.",
          "a": "500~1500",
          "code": false
        },
        {
          "q": "switch على letter لـ A و B و C.",
          "a": "let letter = \"B\";\n\nswitch (letter) {\ncase \"A\":\n  console.log(\"Well done!\");\n  break;\ncase \"B\":\n  console.log(\"Keep up the good work\");\n  break;\ncase \"C\":\n  console.log(\"Let's try a little harder\");\n  break;\n}",
          "code": true
        },
        {
          "q": "أضف default للرسالة \"The notation is incorrect\".",
          "a": "default:\n  console.log(\"The notation is incorrect\");\n  break;",
          "code": true
        }
      ]
    }
  ]
};

export default level37;
