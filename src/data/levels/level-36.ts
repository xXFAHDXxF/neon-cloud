import type { QureoLevel } from "./types";

/** المستوى 36 — مراجعة 34–35 */
const level36: QureoLevel = {
  "title": "المستوى 36 — مراجعة 34–35",
  "lessons": [
    {
      "title": "مراجعة الفصلين 34 و35",
      "questions": [
        {
          "q": "h1 لعرض Sports Festival Program + img sports.png.",
          "a": "<h1>Sports Festival Program</h1>\n<img src=\"sports.png\">",
          "code": true
        },
        {
          "q": "أضف span + class إلى Apple و Giraffe.",
          "a": "<p>My favorite fruit is <span class=\"apple\">Apple</span></p>\n<p>My favorite animal is <span class=\"giraffe\">Giraffe</span></p>",
          "code": true
        },
        {
          "q": "أضف input text + input button Submit.",
          "a": "<h1>Event Content Survey</h1>\n<p>Opinion</p>\n<input type=\"text\">\n<input type=\"button\" value=\"Submit\">",
          "code": true
        },
        {
          "q": "CSS: h1 خلفية pink, li bold, .red أحمر.",
          "a": "h1 {\n  background-color: pink;\n}\nli {\n  font-weight: bold;\n}\n.red {\n  color: red;\n}",
          "code": true
        },
        {
          "q": "CSS: .btn1 lime hover، .btn2 yellow مع 2s transition.",
          "a": ".btn1:hover {\n  background-color: lime;\n}\n.btn2:hover {\n  background-color: yellow;\n  transition: 2s;\n}",
          "code": true
        },
        {
          "q": "CSS: h1 بإطار 10px double red.",
          "a": "h1 {\n  border: 10px double red;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "اختبار منتصف الطريق — 36",
      "questions": [
        {
          "q": "قائمة نقطية تحت Menu.",
          "a": "<p>Menu</p>\n<ul>\n<li>Hamburger</li>\n<li>Pizza</li>\n<li>Sandwich</li>\n</ul>",
          "code": true
        },
        {
          "q": "اختر نتيجة إخراج: <p><span class=\"tomato\">Tomato</span>Hamburger</p> + .tomato { color: red; }",
          "a": "يتم عرض النص \"Tomato\" باللون الاحمر",
          "code": false
        },
        {
          "q": "اختر كود HTML المناسب للصورة.",
          "a": "<p>Phone Number</p>\n<input type=\"text\">\n<input type=\"button\" value=\"Enter\">",
          "code": true
        },
        {
          "q": "أضف value=\"Submit\" إلى الزر.",
          "a": "<input type=\"button\" value=\"Submit\">",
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

export default level36;
