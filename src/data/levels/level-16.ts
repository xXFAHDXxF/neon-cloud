import type { QureoLevel } from "./types";

/** المستوى 16 — المصفوفات */
const level16: QureoLevel = {
  "title": "المستوى 16 — المصفوفات",
  "lessons": [
    {
      "title": "الدرس الثاني — الوصول للعناصر",
      "questions": [
        {
          "q": "أدخل: let tempList = [36, 36, 26, 27, 28, 33, 36];",
          "a": "let tempList = [36, 36, 26, 27, 28, 33, 36];",
          "code": true
        },
        {
          "q": "استخرج 33 من tempList وأخرجها.",
          "a": "let tempList = [36, 36, 26, 27, 28, 33, 36];\nconsole.log(tempList[5]);",
          "code": true
        },
        {
          "q": "أخرج قيمة tempList كاملة.",
          "a": "let tempList = [36, 36, 26, 27, 28, 33, 36];\nconsole.log(tempList);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — المتوسط",
      "questions": [
        {
          "q": "احسب مجموع tempList وأخرجه.",
          "a": "let tempList = [36, 36, 26, 27, 28, 33, 36];\nlet total = 0;\nfor(let i = 0; i < 7; i++){\n  total = total + tempList[i];\n}\nconsole.log(total);",
          "code": true
        },
        {
          "q": "الناقص: total / 7",
          "a": "let tempList = [36, 36, 26, 27, 28, 33, 36];\nlet total = 0;\nfor(let i = 0; i < 7; i++){\n  total = total + tempList[i];\n}\nconsole.log(total / 7);",
          "code": true
        },
        {
          "q": "احسب متوسط قيم steps.",
          "a": "let steps = [16000, 12000, 14605, 9920, 13805, 14500];\nlet total = 0;\nfor (let i = 0; i < 6; i++) {\n  total = total + steps[i];\n}\nconsole.log(total / 6);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الخامس — length",
      "questions": [
        {
          "q": "أضف 30, 28, 29 إلى tempList.",
          "a": "let tempList = [36, 36, 26, 27, 28, 33, 36, 30, 28, 29];",
          "code": true
        },
        {
          "q": "أضف: console.log(tempList.length);",
          "a": "let tempList = [36, 36, 26, 27, 28, 33, 36, 30, 28, 29];\nconsole.log(tempList.length);",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: let num = [5, 10, 15, 20, 25]; console.log(num[2]);",
          "a": "15",
          "code": false
        }
      ]
    }
  ]
};

export default level16;
