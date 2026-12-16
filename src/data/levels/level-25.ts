import type { QureoLevel } from "./types";

/** المستوى 25 — التكرار 3 */
const level25: QureoLevel = {
  "title": "المستوى 25 — التكرار 3",
  "lessons": [
    {
      "title": "الأسس والعامل",
      "questions": [
        {
          "q": "احسب 2×2×2×2×2 باستخدام for.",
          "a": "let num = 1;\nfor (let i = 0; i < 5; i++) {\n  num = num * 2;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "احسب 4×4×4×4.",
          "a": "let num = 1;\nfor (let i = 0; i < 4; i++) {\n  num = num * 4;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "احسب 1×2×3×4×5.",
          "a": "let num = 1;\nfor (let i = 1; i <= 5; i++) {\n  num = num * i;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "احسب 1×2×3×4×5×6×7×8×9×10.",
          "a": "let num = 1;\nfor (let i = 1; i <= 10; i++) {\n  num = num * i;\n}\nconsole.log(num);",
          "code": true
        },
        {
          "q": "احسب 0+1+2+3+4+5.",
          "a": "let num = 0;\nfor (let i = 0; i < 6; i++) {\n  num = num + i;\n}\nconsole.log(num);",
          "code": true
        }
      ]
    }
  ]
};

export default level25;
