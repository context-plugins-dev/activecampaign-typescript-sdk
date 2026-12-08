import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { answerTypeEnumSchema } from "../answer-type-enum.js";
import { blankEnumSchema } from "../blank-enum.js";

export type AnswerType = unknown;

export const answerTypeSchema: Schema<AnswerType> = s.of<AnswerType>(
  s.union([s.lazy(() => answerTypeEnumSchema), s.lazy(() => blankEnumSchema), s.unknown()]),
);
