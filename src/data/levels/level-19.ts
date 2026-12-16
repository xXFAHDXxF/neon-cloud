import type { QureoLevel } from "./types";

/** المستوى 19 — CSS (أساسيات) */
const level19: QureoLevel = {
  "title": "المستوى 19 — CSS (أساسيات)",
  "lessons": [
    {
      "title": "الألوان والخطوط",
      "questions": [
        {
          "q": "اجعل h1 أحمر.",
          "a": "h1{\n  color: red;\n}",
          "code": true
        },
        {
          "q": "عدّل لون h1 إلى أزرق.",
          "a": "h1{\n  color: blue;\n}",
          "code": true
        },
        {
          "q": "اجعل p أحمر مع h1 أزرق.",
          "a": "h1{\n  color: blue;\n}\np{\n  color: red;\n}",
          "code": true
        },
        {
          "q": "الناقص: background-color: yellow;",
          "a": "h1{\n  color: blue;\n  background-color: yellow;\n}\np{\n  color: red;\n}",
          "code": true
        },
        {
          "q": "اجعل p عريضًا.",
          "a": "p {\n  font-weight: bold;\n}",
          "code": true
        },
        {
          "q": "صغّر حجم النص إلى 10px.",
          "a": "p {\n  font-size : 10px;\n}",
          "code": true
        },
        {
          "q": "الناقص: class=\"sea\" و class=\"mountains\"",
          "a": "<p class=\"sea\">Let's go to the sea.</p>\n<p class=\"mountains\">Let's go to the mountains.</p>",
          "code": true
        },
        {
          "q": "اجعل apple أحمر و watermelon أخضر.",
          "a": ".apple{\n  color:red;\n}\n.watermelon{\n  color:green;\n}",
          "code": true
        },
        {
          "q": "اختر الوسم المناسب لقائمة منقطة.",
          "a": "ul tag",
          "code": false
        }
      ]
    }
  ]
};

export default level19;
