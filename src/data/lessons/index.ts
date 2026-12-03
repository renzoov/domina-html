import type { LessonContent } from "../../layouts/LessonLayout.astro";
import { SEC0_LESSONS } from "./sec0";
import { SEC1_LESSONS } from "./sec1";
import { SEC2_LESSONS } from "./sec2";
import { SEC3_LESSONS } from "./sec3";
import { SEC4_LESSONS } from "./sec4";
import { SEC5_LESSONS } from "./sec5";
import { SEC6_LESSONS } from "./sec6";
import { SEC7_LESSONS } from "./sec7";
import { SEC8_LESSONS } from "./sec8";
import { SEC9_LESSONS } from "./sec9";
import { SEC10_LESSONS } from "./sec10";
import { SEC11_LESSONS } from "./sec11";
import { SEC12_LESSONS } from "./sec12";

export const LESSONS_BY_ID: Record<string, LessonContent> = {
  ...SEC0_LESSONS,
  ...SEC1_LESSONS,
  ...SEC2_LESSONS,
  ...SEC3_LESSONS,
  ...SEC4_LESSONS,
  ...SEC5_LESSONS,
  ...SEC6_LESSONS,
  ...SEC7_LESSONS,
  ...SEC8_LESSONS,
  ...SEC9_LESSONS,
  ...SEC10_LESSONS,
  ...SEC11_LESSONS,
  ...SEC12_LESSONS
};
