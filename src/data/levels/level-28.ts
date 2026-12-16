import type { QureoLevel } from "./types";

/** المستوى 28 — for...of */
const level28: QureoLevel = {
  "title": "المستوى 28 — for...of",
  "lessons": [
    {
      "title": "الدرس الأول — المصفوفات و for",
      "questions": [
        {
          "q": "أسند درجات الأسبوع: 2, 1, 2, 1, 0, 1, 1 إلى degreeList وأخرج القيمة الرابعة.",
          "a": "let degreeList = [2, 1, 2, 1, 0, 1, 1];\nconsole.log(degreeList[4]);",
          "code": true
        },
        {
          "q": "فيما تُستخدم حلقات for؟",
          "a": "تكرار الأشياء",
          "code": false
        },
        {
          "q": "اطبع كل قيم degreeList باستخدام for.",
          "a": "let degreeList = [2, 1, 2, 1, 0, 1, 1];\nfor (let i = 0; i < 7; i++) {\n  console.log(degreeList[i]);\n}",
          "code": true
        },
        {
          "q": "الناقص: degreeList.length",
          "a": "let degreeList = [2, 1, 2, 1, 0, 1, 1];\nfor (let i = 0; i < degreeList.length; i++) {\n  console.log(degreeList[i]);\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثاني — مقدمة for...of",
      "questions": [
        {
          "q": "انقر على \"تشغيل الكود\" دون تعديل.",
          "a": "تشغيل الكود",
          "code": false
        },
        {
          "q": "اطبع كل قيم degreeList باستخدام for...of.",
          "a": "let degreeList = [8, 6, 11, 10, 9, 7, 12];\nfor (let degree of degreeList) {\n  console.log(degree);\n}",
          "code": true
        }
      ]
    },
    {
      "title": "الدرس الثالث — for...of تطبيقي",
      "questions": [
        {
          "q": "اطبع كل قيم numList باستخدام num في for...of.",
          "a": "let numList = [5, 10, 15, 20];\nfor (let num of numList) {\n  console.log(num);\n}",
          "code": true
        },
        {
          "q": "اطبع كل قيم wordList باستخدام word.",
          "a": "let wordList = [\"apple\", \"banana\", \"orange\"];\nfor (let word of wordList) {\n  console.log(word);\n}",
          "code": true
        }
      ]
    },
    {
      "title": "مراجعة المستوى 28",
      "questions": [
        {
          "q": "اختر نتيجة إخراج: let numList = [8, 6, 11, 10, 9, 7, 12]; console.log(numList[2]);",
          "a": "11",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج: for (let i = 0; i < 3; i++) على [10, 11, 12].",
          "a": "10\n11\n12",
          "code": false
        },
        {
          "q": "اختر نتيجة إخراج: for (let i = 0; i < numList.length; i++) على [5, 6, 7].",
          "a": "5\n6\n7",
          "code": false
        },
        {
          "q": "اطبع كل قيم numList باستخدام for...of.",
          "a": "let numList = [2, 4, 6, 8];\nfor (let num of numList) {\n  console.log(num);\n}",
          "code": true
        },
        {
          "q": "اطبع كل قيم wordList باستخدام for...of.",
          "a": "let wordList = [\"Good morning\", \"Good night\", \"Hello\"];\nfor (let word of wordList) {\n  console.log(word);\n}",
          "code": true
        }
      ]
    }
  ]
};

export default level28;
