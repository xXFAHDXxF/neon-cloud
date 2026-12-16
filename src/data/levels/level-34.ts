import type { QureoLevel } from "./types";

/** المستوى 34 — HTML (جداول وقوائم وأزرار) */
const level34: QureoLevel = {
  "title": "المستوى 34 — HTML (جداول وقوائم وأزرار)",
  "lessons": [
    {
      "title": "الدرس الأول — h1 / p / ul / img",
      "questions": [
        {
          "q": "أدخل: <h1>Sports Tournament Program</h1>",
          "a": "<h1>Sports Tournament Program</h1>",
          "code": true
        },
        {
          "q": "أضف السطر الثاني: <p>Events</p>",
          "a": "<h1>Sports Tournament Program</h1>\n<p>Events</p>",
          "code": true
        },
        {
          "q": "أضف ul/li من السطر الثالث.",
          "a": "<h1>Sports Tournament Program</h1>\n<p>Events</p>\n<ul>\n<li>Frisbee</li>\n<li>Softball</li>\n<li>Bread-eating race</li>\n</ul>",
          "code": true
        },
        {
          "q": "أضف img في السطر الثامن.",
          "a": "<h1>Sports Tournament Program</h1>\n<p>Events</p>\n<ul>\n<li>Frisbee</li>\n<li>Softball</li>\n<li>Bread-eating race</li>\n</ul>\n<img src=\"sports.png\">",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — span و class",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "الناقص: <span> و </span> حول sea.",
          "a": "<p>Let's go to the <span>sea</span></p>\n<p class=\"mountain\">Let's go to the mountains</p>",
          "code": true
        },
        {
          "q": "الناقص: class=\"sea\" و class=\"mountain\"",
          "a": "<p>Let's go to the <span class=\"sea\">sea</span></p>\n<p>Let's go to the <span class=\"mountain\">mountain</span></p>",
          "code": true
        },
        {
          "q": "أضف span + class لـ Apple, Giraffe, Light blue sneakers.",
          "a": "<p>My favorite fruit is <span class=\"apple\">Apple</span></p>\n<p>My favorite animal is <span class=\"giraffe\">Giraffe</span></p>\n<p>Today's shoes are <span class=\"sneaker\">Light blue sneakers</span></p>",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — input",
      "questions": [
        {
          "q": "أضف في السطر الثالث: <input type=\"text\">",
          "a": "<h1>Event Content Survey</h1>\n<p>Opinion</p>\n<input type=\"text\">",
          "code": true
        },
        {
          "q": "أضف في السطر الرابع: <input type=\"button\">",
          "a": "<h1>Event Content Survey</h1>\n<p>Opinion</p>\n<input type=\"text\">\n<input type=\"button\">",
          "code": true
        },
        {
          "q": "عدّل السطر الرابع ليصبح: <input type=\"button\" value=\"Submit\">",
          "a": "<h1>Event Content Survey</h1>\n<p>Opinion</p>\n<input type=\"text\">\n<input type=\"button\" value=\"Submit\">",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 34",
      "questions": [
        {
          "q": "قائمة نقطية تحت Menu (Hamburger, Pizza, Sandwich).",
          "a": "<p>Menu</p>\n<ul>\n<li>Hamburger</li>\n<li>Pizza</li>\n<li>Sandwich</li>\n</ul>",
          "code": true
        },
        {
          "q": "اختر كود الصورة cody.png.",
          "a": "<img src=\"cody.png\">",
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
          "q": "أضف value=\"Submit\" إلى زر.",
          "a": "<input type=\"button\" value=\"Submit\">",
          "code": true
        }
      ]
    }
  ]
};

export default level34;
