import type { QureoLevel } from "./types";

/** المستوى 20 — مراجعة 18–19 */
const level20: QureoLevel = {
  "title": "المستوى 20 — مراجعة 18–19",
  "lessons": [
    {
      "title": "مراجعة من 18 إلى 19",
      "questions": [
        {
          "q": "h1 لعرض Travel Itinerary، h2 لعرض Packing List.",
          "a": "<h1>Travel Itinerary</h1>\n<h2>Packing List</h2>",
          "code": true
        },
        {
          "q": "p لعرض Wallet, Hat, Handkerchief مع br بعد Wallet و Hat.",
          "a": "<h1>Travel Itinerary</h1>\n<h2>Packing List</h2>\n<p>Wallet<br>\nHat<br>\nHandkerchief</p>",
          "code": true
        },
        {
          "q": "قائمة نقطية لـ Wallet, Hat, Handkerchief.",
          "a": "<h1>Travel Itinerary</h1>\n<h2>Packing List</h2>\n<ul>\n<li>Wallet</li>\n<li>Hat</li>\n<li>Handkerchief</li>\n</ul>",
          "code": true
        },
        {
          "q": "قائمة مرقمة لطريقة عمل حساء الطماطم.",
          "a": "<h1>How to Make Tomato Soup</h1>\n<ol>\n<li>Boil water</li>\n<li>Add ingredients</li>\n<li>Adjust the seasoning</li>\n</ol>",
          "code": true
        },
        {
          "q": "أضف صورة cody.png في السطر الثالث.",
          "a": "<h1>Cody's Page</h1>\n<p>My name is Cody.</p>\n<img src=\"cody.png\">",
          "code": true
        },
        {
          "q": "أضف alt لصورة كودي.",
          "a": "<h1>Cody's Page</h1>\n<p>My name is Cody.</p>\n<img src=\"miss.png\" alt=\"Cody's striking pose\">",
          "code": true
        },
        {
          "q": "اجعل h1 أحمر.",
          "a": "h1{ color: red; }",
          "code": true
        },
        {
          "q": "اجعل خلفية h1 أصفر و p عريضًا.",
          "a": "h1 {\n  color: red;\n  background-color: yellow;\n}\np {\n  font-weight: bold;\n}",
          "code": true
        },
        {
          "q": "أضف classes japanese, english, french إلى فقرات.",
          "a": "<h1>Greetings of the World</h1>\n<p class=\"japanese\">Konnichiwa</p>\n<p class=\"english\">Hello</p>\n<p class=\"french\">Bonjour</p>",
          "code": true
        },
        {
          "q": "أضف قواعد CSS للأصناف japanese/english/french.",
          "a": "h1 {\n  color: red;\n  background-color: yellow;\n}\np {\n  font-weight: bold;\n}\n.japanese{\n  color: lime;\n}\n.english{\n  color: purple;\n}\n.french{\n  color: navy;\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة واختبار المستوى 20",
      "questions": [
        {
          "q": "ضع النص Good morning داخل وسم p.",
          "a": "<p>Good morning</p>",
          "code": true
        },
        {
          "q": "اختر الوسم المناسب لكسر السطر.",
          "a": "br tag",
          "code": false
        },
        {
          "q": "اختر الوسم لعرض صورة image.png.",
          "a": "<img src=\"image.png\">",
          "code": true
        },
        {
          "q": "اختر نوع العرض لقائمة ul تحتوي strawberry, cherry, orange.",
          "a": "strawberry・\ncherry・\norange・",
          "code": false
        },
        {
          "q": "حدد القيمة yellow.",
          "a": "h1 {\n  color:yellow\n}",
          "code": true
        },
        {
          "q": "اختر الوصف الصحيح لـ background-color.",
          "a": "تغيير لون الخلفية",
          "code": false
        },
        {
          "q": "اختر الوصف الصحيح لـ font-weight: bold.",
          "a": "يصبح الخط عريضًا",
          "code": false
        },
        {
          "q": "حدد h3 كـ selector بلون أحمر.",
          "a": "h3{\n  color: red;\n}",
          "code": true
        },
        {
          "q": "اجعل .fish أزرق.",
          "a": ".fish{\n  color: blue;\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level20;
