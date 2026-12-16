import type { QureoLevel } from "./types";

/** المستوى 35 — CSS (متقدم) */
const level35: QureoLevel = {
  "title": "المستوى 35 — CSS (متقدم)",
  "lessons": [
    {
      "title": "الدرس الأول — CSS أساسي و class",
      "questions": [
        {
          "q": "اجعل h1 أحمر.",
          "a": "h1 {\n  color: red;\n}",
          "code": true
        },
        {
          "q": "أضف background-color: pink.",
          "a": "h1 {\n  color: red;\n  background-color: pink;\n}",
          "code": true
        },
        {
          "q": "أضف قواعد li.",
          "a": "h1 {\n  color: red;\n  background-color: pink;\n}\nli {\n  font-size: 24px;\n  font-weight: 900;\n}",
          "code": true
        },
        {
          "q": "عدّل السطر الرابع لإضافة class=\"blue\" لـ Math Practice.",
          "a": "<h1>Homework List</h1>\n<ul>\n<li>History Study</li>\n<li class=\"blue\">Math Practice</li>\n<li>Essay</li>\n</ul>",
          "code": true
        },
        {
          "q": "أضف قاعدة .blue بلون أزرق.",
          "a": "h1 {\n  color: red;\n  background-color: pink;\n}\nli {\n  font-size: 24px;\n  font-weight: 900;\n}\n.blue {\n  color: blue;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — :hover",
      "questions": [
        {
          "q": "الناقص: background-color: aqua;",
          "a": ".btn1 {\n  background-color: aqua;\n}",
          "code": true
        },
        {
          "q": "أضف .btn2:hover باللون الأصفر.",
          "a": ".btn1 {\n  background-color: aqua;\n}\n.btn2:hover {\n  background-color: yellow;\n}",
          "code": true
        },
        {
          "q": "عدّل .btn1:hover ليصبح lime.",
          "a": ".btn1:hover {\n  background-color: lime;\n}\n.btn2:hover {\n  background-color: yellow;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — transition",
      "questions": [
        {
          "q": "أضف transition: 2s إلى .btn1:hover.",
          "a": ".btn1:hover {\n  background-color: lime;\n  transition: 2s;\n}\n.btn2:hover {\n  background-color: yellow;\n}",
          "code": true
        },
        {
          "q": "أضف transition: 5s إلى .btn2:hover.",
          "a": ".btn1:hover {\n  background-color: lime;\n  transition: 2s;\n}\n.btn2:hover {\n  background-color: yellow;\n  transition: 5s;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الرابع — border",
      "questions": [
        {
          "q": "أضف border: solid;",
          "a": "h1 {\n  border: solid;\n}",
          "code": true
        },
        {
          "q": "غيّر إلى border: double;",
          "a": "h1 {\n  border: double;\n}",
          "code": true
        },
        {
          "q": "الناقص: 10px",
          "a": "h1 {\n  border: 10px double;\n}",
          "code": true
        },
        {
          "q": "الناقص: blue",
          "a": "h1 {\n  border: 10px double blue;\n}",
          "code": true
        },
        {
          "q": "اجعل الإطار 5px solid red.",
          "a": "h1 {\n  border: 5px solid red;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 35",
      "questions": [
        {
          "q": "اختر الطريقة الصحيحة لإضافة class إلى <p>CAT</p>.",
          "a": "<p class=\"cat\">CAT</p>",
          "code": true
        },
        {
          "q": "اختر CSS لجعل الزر أحمر عند hover.",
          "a": ".btn:hover {\n  background-color: red;\n}",
          "code": true
        },
        {
          "q": "اختر CSS لجعل الزر يتحول للأحمر خلال 5 ثواني.",
          "a": ".btn:hover {\n  background-color: red;\n  transition: 5s;\n}",
          "code": true
        },
        {
          "q": "اختر قيمة الإطار المزدوج.",
          "a": "double",
          "code": false
        },
        {
          "q": "اختر CSS لـ h1 بإطار 10px solid blue.",
          "a": "h1 {\n  border: 10px solid blue;\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level35;
