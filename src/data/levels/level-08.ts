import type { QureoLevel } from "./types";

/** المستوى الثامن — مراجعة 5–7 */
const level08: QureoLevel = {
  "title": "المستوى الثامن — مراجعة 5–7",
  "lessons": [
    {
      "title": "مراجعة المستوى الثامن",
      "questions": [
        {
          "q": "أعلن science = 100، وإذا كانت 100 اطبع \"The reward is a cake\".",
          "a": "let science = 100;\nif (science == 100){console.log(\"The reward is a cake\");}",
          "code": true
        },
        {
          "q": "هل ينتج true أم false؟ let science = 80; console.log(science == 60);",
          "a": "false",
          "code": false
        },
        {
          "q": "أضف else لطباعة \"No reward\".",
          "a": "let science = 80;\nif (science == 100){console.log(\"The reward is a cake\");}\nelse {console.log(\"No reward\");}",
          "code": true
        },
        {
          "q": "الناقص: if (test <= 50){console.log(\"Homework\");}",
          "a": "let test = 30;\nif (test <= 50){console.log(\"Homework\");}\nelse {console.log(\"No homework\");}",
          "code": true
        },
        {
          "q": "أعلن num = 7، إذا كانت 7 اطبع \"Correct\".",
          "a": "let num = 7\nif (num == 7){console.log(\"Correct\")}",
          "code": true
        }
      ]
    }
  ]
};

export default level08;
