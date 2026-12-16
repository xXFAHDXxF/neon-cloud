import type { QureoLevel } from "./types";

/** المستوى 18 — HTML (أساسيات) */
const level18: QureoLevel = {
  "title": "المستوى 18 — HTML (أساسيات)",
  "lessons": [
    {
      "title": "وسوم HTML",
      "questions": [
        {
          "q": "الناقص: <h1> و </h1> حول Cody's Notepad.",
          "a": "<h1>Cody's Notepad</h1>",
          "code": true
        },
        {
          "q": "الناقص: <h3></h3> و <h6></h6>.",
          "a": "<h3>Cody's Notepad</h3>\n<h6>Today's shopping list</h6>",
          "code": true
        },
        {
          "q": "أضف في السطر الثالث: <p>Bread</p>",
          "a": "<h1>Cody's Notepad</h1>\n<h2>Today's shopping list</h2>\n<p>Bread</p>",
          "code": true
        },
        {
          "q": "الناقص: <br> و <br> بين Bread و Ham و Cheese.",
          "a": "<h1>Cody's Notepad</h1>\n<h2>Today's shopping list</h2>\n<p>Bread<br>\nHam<br>\nCheese</p>",
          "code": true
        }
      ]
    },
    {
      "title": "القوائم والصور",
      "questions": [
        {
          "q": "قائمة تسوق بـ h1, h2, p, br.",
          "a": "<h1>Rick's Notebook</h1>\n<h2>Shopping List</h2>\n<p>Tomato<br>\nOnion<br>\nMushroom<br>\nGarlic</p>",
          "code": true
        },
        {
          "q": "قائمة نقطية ul/li لعناصر Tomato, Onion, Mushroom, Garlic.",
          "a": "<h1>Shopping List</h1>\n<ul>\n<li>Tomato</li>\n<li>Onion</li>\n<li>Mushroom</li>\n<li>Garlic</li>\n</ul>",
          "code": true
        },
        {
          "q": "قائمة مرقمة ol/li لجدول الحصص.",
          "a": "<h1>Tomorrow's Schedule</h1>\n<ol>\n<li>Science</li>\n<li>Math</li>\n<li>Music</li>\n<li>History</li>\n<li>Physical Education</li>\n</ol>",
          "code": true
        },
        {
          "q": "أضف <img> داخل li في السطر الثالث.",
          "a": "<h1>Cooking Wishlist</h1>\n<ul>\n<li>Curry rice<img></li>\n<li>Japanese rice omelette</li>\n</ul>",
          "code": true
        },
        {
          "q": "أضف src=\"curry.png\" إلى img.",
          "a": "<h1>Cooking Wishlist</h1>\n<ul>\n<li>Curry rice<img src=\"curry.png\"></li>\n<li>Japanese rice omelette</li>\n</ul>",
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
        }
      ]
    }
  ]
};

export default level18;
