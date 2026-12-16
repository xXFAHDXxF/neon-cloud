/** أنواع بيانات المستويات — مشتركة بين ملفات level-XX.ts وindex.ts */
export interface QureoQuestion {
  /** نص السؤال كما هو من المنصة */
  q: string;
  /** الإجابة أو الكود */
  a: string;
  /** true إذا كانت الإجابة كودًا برمجيًا */
  code: boolean;
}

export interface QureoLesson {
  title: string;
  questions: QureoQuestion[];
}

export interface QureoLevel {
  title: string;
  lessons: QureoLesson[];
}
