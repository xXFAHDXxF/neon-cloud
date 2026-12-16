import type { QureoLevel } from "./types";

/** المستوى الثاني — العمليات الحسابية */
const level02: QureoLevel = {
  "title": "المستوى الثاني — العمليات الحسابية",
  "lessons": [
    {
      "title": "الدرس الأول — الحساب الأساسي",
      "questions": [
        {
          "q": "أنشئ برنامجك: اعرض \"Let's calculate.\" في وحدة التحكم.",
          "a": "console.log(\"Let's calculate.\");",
          "code": true
        },
        {
          "q": "أدخل نفس البرنامج كما في الأسفل.",
          "a": "console.log(\"1+1\");",
          "code": true
        },
        {
          "q": "لنعدّل البرنامج ليصبح نفس ما يلي.",
          "a": "console.log(1+1);",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 1400+3600 ويعرض النتيجة.",
          "a": "console.log(1400+3600);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — الجمع والطرح والضرب والقسمة",
      "questions": [
        {
          "q": "اجعل الكمبيوتر يحسب 432+345 ويعرض النتيجة.",
          "a": "console.log(432+345);",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 100-50 ويعرض النتيجة.",
          "a": "console.log(100-50);",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 5×6 ويعرض النتيجة.",
          "a": "console.log(5*6);",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 10÷5 ويعرض النتيجة.",
          "a": "console.log(10/5);",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 10000000000 × 10000000000.",
          "a": "console.log(10000000000*10000000000);",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — دمج النصوص مع الحساب",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل البرنامج.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "أدخل نفس البرنامج: النواقص هي + + ثم (250 * 2).",
          "a": "console.log(\"Set of 2 coffees \" + (250 * 2) + \" codycoins\");",
          "code": true
        },
        {
          "q": "أدخل نفس البرنامج: الناقص هو (250 * 2).",
          "a": "console.log(\"Set of 2 coffees \" + (250 * 2) + \" codycoins\");",
          "code": true
        },
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل البرنامج.",
          "a": "تشغيل الكود",
          "code": false
        }
      ]
    },
    {
      "title": "الدرس الرابع — ضرب ودمج",
      "questions": [
        {
          "q": "أكمل السطر الثاني: الناقص هو + (250 * 3) +",
          "a": "console.log(\"Set of 3 coffees \" + (250 * 3) + \" codycoins\");",
          "code": true
        },
        {
          "q": "أكمل البرنامج: الناقص هو + (320 * 1) +",
          "a": "console.log(\"One muffin \" + (320 * 1) + \" codycoins\");",
          "code": true
        },
        {
          "q": "اعرض \"Two muffins 640 codycoins\".",
          "a": "console.log(\"Two muffins \" + (320 * 2) + \" codycoins\");",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى الثاني",
      "questions": [
        {
          "q": "اختر البرنامج الصحيح لعرض نتيجة 50+100.",
          "a": "console.log(50 + 100);",
          "code": true
        },
        {
          "q": "اختر الرمز الصحيح للقسمة المستخدم في البرنامج.",
          "a": "/",
          "code": false
        },
        {
          "q": "اجعل الكمبيوتر يحسب 19+40 ويعرض النتيجة.",
          "a": "console.log(19+40);",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 7-2 ويعرض النتيجة.",
          "a": "console.log(7-2);",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 15÷5 ويعرض النتيجة.",
          "a": "console.log(15/5);",
          "code": true
        },
        {
          "q": "اعرض \"Today is the 17th. 7 days ago was the 10th.\"",
          "a": "console.log(\"Today is the 17th.7 days ago was the \" + (17 - 7) + \"th.\");",
          "code": true
        },
        {
          "q": "اجعل الكمبيوتر يحسب 2*5 ويعرض \"The answer is 10.\"",
          "a": "console.log(\"The answer is \" + (2*5) + \".\");",
          "code": true
        }
      ]
    }
  ]
};

export default level02;
