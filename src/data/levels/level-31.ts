import type { QureoLevel } from "./types";

/** المستوى 31 — دوال بمعاملات متعددة */
const level31: QureoLevel = {
  "title": "المستوى 31 — دوال بمعاملات متعددة",
  "lessons": [
    {
      "title": "الدرس الأول — دالة بمعاملين",
      "questions": [
        {
          "q": "دالة sum تجمع freestyle و breaststroke.",
          "a": "function sum(freestyle, breaststroke) {\n  let result = freestyle + breaststroke;\n  return result;\n}",
          "code": true
        },
        {
          "q": "أضف: console.log(sum(39.5, 60.5));",
          "a": "function sum(freestyle, breaststroke) {\n  let result = freestyle + breaststroke;\n  return result;\n}\nconsole.log(sum(39.5, 60.5));",
          "code": true
        },
        {
          "q": "أضف teamRed = sum(39.5, 60.5) واطبعها.",
          "a": "function sum(freestyle, breaststroke) {\n  let time = freestyle + breaststroke;\n  return time;\n}\nlet teamRed = sum(39.5, 60.5);\nconsole.log(teamRed);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — إضافة معامل ثالث",
      "questions": [
        {
          "q": "الناقص: backstroke / backstroke / 58.5",
          "a": "function sum(freestyle, breaststroke, backstroke) {\n  let time = freestyle + breaststroke + backstroke;\n  return time;\n}\nlet teamRed = sum(39.5, 60.5, 58.5);\nconsole.log(teamRed);",
          "code": true
        },
        {
          "q": "أضف teamBlue = sum(40, 62, 58).",
          "a": "function sum(freestyle, breaststroke, backstroke) {\n  let time = freestyle + breaststroke + backstroke;\n  return time;\n}\nlet teamRed = sum(39.5, 60.5, 58.5);\nconsole.log(teamRed);\nlet teamBlue = sum(40, 62, 58);\nconsole.log(teamBlue);",
          "code": true
        },
        {
          "q": "أضف teamGreen = sum(41, 59.5, 60).",
          "a": "function sum(freestyle, breaststroke, backstroke) {\n  let time = freestyle + breaststroke + backstroke;\n  return time;\n}\nlet teamRed = sum(39.5, 60.5, 58.5);\nconsole.log(teamRed);\nlet teamBlue = sum(40, 62, 58);\nconsole.log(teamBlue);\nlet teamGreen = sum(41, 59.5, 60);\nconsole.log(teamGreen);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — Math.min للأسرع",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "الناقص: Math.min(158.5, 160, 160.5)",
          "a": "console.log(\"The fastest time is\" + Math.min(158.5, 160, 160.5));",
          "code": true
        },
        {
          "q": "الناقص: Math.min(teamRed, teamBlue, teamGreen)",
          "a": "console.log(\"The fastest time is\" + Math.min(teamRed, teamBlue, teamGreen));",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 31",
      "questions": [
        {
          "q": "دالة calculation3 تضرب a×b×c.",
          "a": "function calculation3(a, b, c){\n  let result = a * b * c;\n  return result;\n}\nconsole.log(calculation3(2, 3, 4));",
          "code": true
        },
        {
          "q": "اختر البرنامج الصحيح لتمرير 3, 5, 10 إلى calculation3.",
          "a": "console.log(calculation3(3, 5, 10));",
          "code": true
        },
        {
          "q": "أعلن num1 = calculation3(5, 10, 15).",
          "a": "function calculation3(a, b, c) {\n  let result = a * b * c;\n  return result;\n}\nlet num1 = calculation3(5, 10, 15);\nconsole.log(num1);",
          "code": true
        },
        {
          "q": "أضف num2 = calculation3(4, 4, 4).",
          "a": "let num2 = calculation3(4, 4, 4);\nconsole.log(num2);",
          "code": true
        },
        {
          "q": "اختر البرنامج الذي يعرض أصغر قيمة من num1, num2, num3.",
          "a": "console.log(Math.min(num1, num2, num3));",
          "code": true
        }
      ]
    }
  ]
};

export default level31;
