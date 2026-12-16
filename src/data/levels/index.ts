/**
 * فهرس المستويات — يجمع ملفات level-01.ts .. level-42.ts في وحدة واحدة.
 * كل مستوى في ملف مستقل حتى يسهل التعديل والصيانة دون لمس بقية المستويات.
 */
import type { QureoLevel } from "./types";
import level01 from "./level-01";
import level02 from "./level-02";
import level03 from "./level-03";
import level04 from "./level-04";
import level05 from "./level-05";
import level06 from "./level-06";
import level07 from "./level-07";
import level08 from "./level-08";
import level09 from "./level-09";
import level10 from "./level-10";
import level11 from "./level-11";
import level12 from "./level-12";
import level13 from "./level-13";
import level14 from "./level-14";
import level15 from "./level-15";
import level16 from "./level-16";
import level17 from "./level-17";
import level18 from "./level-18";
import level19 from "./level-19";
import level20 from "./level-20";
import level21 from "./level-21";
import level22 from "./level-22";
import level23 from "./level-23";
import level24 from "./level-24";
import level25 from "./level-25";
import level26 from "./level-26";
import level27 from "./level-27";
import level28 from "./level-28";
import level29 from "./level-29";
import level30 from "./level-30";
import level31 from "./level-31";
import level32 from "./level-32";
import level33 from "./level-33";
import level34 from "./level-34";
import level35 from "./level-35";
import level36 from "./level-36";
import level37 from "./level-37";
import level38 from "./level-38";
import level39 from "./level-39";
import level40 from "./level-40";
import level41 from "./level-41";
import level42 from "./level-42";

/** المستويات المتاحة فعليًا (مفتاحها رقم المستوى) */
export const QUREO_LEVELS: Record<number, QureoLevel> = {
  1: level01,
  2: level02,
  3: level03,
  4: level04,
  5: level05,
  6: level06,
  7: level07,
  8: level08,
  9: level09,
  10: level10,
  11: level11,
  12: level12,
  13: level13,
  14: level14,
  15: level15,
  16: level16,
  17: level17,
  18: level18,
  19: level19,
  20: level20,
  21: level21,
  22: level22,
  23: level23,
  24: level24,
  25: level25,
  26: level26,
  27: level27,
  28: level28,
  29: level29,
  30: level30,
  31: level31,
  32: level32,
  33: level33,
  34: level34,
  35: level35,
  36: level36,
  37: level37,
  38: level38,
  39: level39,
  40: level40,
  41: level41,
  42: level42,
};

/** أرقام المستويات المتاحة مرتبة تصاعديًا */
export const QUREO_AVAILABLE_LEVELS: number[] = Object.keys(QUREO_LEVELS)
  .map(Number)
  .sort((a, b) => a - b);

export type { QureoLevel, QureoLesson, QureoQuestion } from "./types";
