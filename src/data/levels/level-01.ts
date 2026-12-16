import type { QureoLevel } from "./types";

/** المستوى الأول — الأساسيات */
const level01: QureoLevel = {
  "title": "المستوى الأول — الأساسيات",
  "lessons": [
    {
      "title": "الدرس الأول — انضم إلى ريكي",
      "questions": [
        {
          "q": "انضم إلى ريكي في محادثة! أجب عن أسئلة ريكي.",
          "a": "أريد أن ألعب به!",
          "code": false
        }
      ]
    },
    {
      "title": "الدرس الثاني — لغات البرمجة",
      "questions": [
        {
          "q": "كم عدد لغات البرمجة الموجودة في العالم؟",
          "a": "أكثر من 100 نوع",
          "code": false
        }
      ]
    },
    {
      "title": "الدرس الثالث — أول برنامج",
      "questions": [
        {
          "q": "أدخل نفس البرنامج كما في الأسفل ثم شغّل الكود. (Hello)",
          "a": "console.log(\"Hello\");",
          "code": true
        },
        {
          "q": "أدخل نفس البرنامج كما في الأسفل ثم شغّل الكود. (Good morning)",
          "a": "console.log(\"Good morning\");",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الرابع — المحرر",
      "questions": [
        {
          "q": "ماذا تُسمى الشاشة السوداء التي تكتب فيها برنامجك؟",
          "a": "المحرر",
          "code": false
        },
        {
          "q": "أدخل نفس البرنامج كما في الأسفل ثم شغّل الكود. (Good evening)",
          "a": "console.log(\"Good evening\");",
          "code": true
        },
        {
          "q": "أنشئ برنامجك: اعرض \"Good night\" في وحدة التحكم.",
          "a": "console.log(\"Good night\");",
          "code": true
        },
        {
          "q": "ابحث عن الأخطاء في برنامجك، وبمجرد أن تجد الخطأ اضغط على \"تشغيل الكود\".",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "أنشئ برنامجك: اعرض \"Good luck\" في وحدة التحكم.",
          "a": "console.log(\"Good luck\");",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الخامس — التعليقات",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل البرنامج.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "لنعدّل السطر الأول ليصبح نفس البرنامج كما في الأسفل.",
          "a": "//When executed, the text is output to the console.\nconsole.log(\"Hello\");",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس السادس — تعليق الأسطر",
      "questions": [
        {
          "q": "أنشئ برنامجك: ضع تعليقًا بالجملة \"Greetings for the day\".",
          "a": "//Greetings for the day.\nconsole.log(\"Good morning\");\nconsole.log(\"Hello\");\nconsole.log(\"Good evening\");",
          "code": true
        },
        {
          "q": "لنعدّل السطر الثاني ليصبح نفس البرنامج كما في الأسفل.",
          "a": "console.log(\"Eggs\");\n//console.log(\"Apple\");\nconsole.log(\"Milk\");",
          "code": true
        },
        {
          "q": "عدّل برنامجك: علّق البرنامج الذي يعرض \"Fish\".",
          "a": "console.log(\"Lion\");\n//console.log(\"Fish\");\nconsole.log(\"Elephant\");\nconsole.log(\"Giraffe\");",
          "code": true
        },
        {
          "q": "هل يبدو كل شيء جيدًا حتى الآن؟",
          "a": "نعم، ممتاز",
          "code": false
        }
      ]
    },
    {
      "title": "مراجعة المستوى الأول",
      "questions": [
        {
          "q": "اختر البرنامج الصحيح لعرض \"Hello\" في وحدة التحكم.",
          "a": "console.log(\"Hello\");",
          "code": true
        },
        {
          "q": "أنشئ برنامجك: اعرض \"Good morning\" في وحدة التحكم.",
          "a": "console.log(\"Good morning\");",
          "code": true
        },
        {
          "q": "أنشئ برنامجك: اعرض \"Programming\" في وحدة التحكم.",
          "a": "console.log(\"Programming\");",
          "code": true
        },
        {
          "q": "أنشئ برنامجك: اعرض \"Hello\" في وحدة التحكم.",
          "a": "console.log(\"Hello\");",
          "code": true
        },
        {
          "q": "يرجى اختيار الطريقة الصحيحة لكتابة التعليق.",
          "a": "//Write your comments here.",
          "code": true
        },
        {
          "q": "علّق البرنامج بحيث تكون المخرجات: Hello. / My name is / Cody.",
          "a": "console.log(\"Hello.\");\nconsole.log(\"My name is\");\n//console.log(\"Rick.\");\nconsole.log(\"Cody.\");",
          "code": true
        }
      ]
    }
  ]
};

export default level01;
