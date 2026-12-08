import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { answerPhoneDefaultCountryEnumSchema } from "../answer-phone-default-country-enum.js";
import { blankEnumSchema } from "../blank-enum.js";

export type AnswerPhoneDefaultCountry = unknown;

export const answerPhoneDefaultCountrySchema: Schema<AnswerPhoneDefaultCountry> =
  s.of<AnswerPhoneDefaultCountry>(
    s.union([s.lazy(() => answerPhoneDefaultCountryEnumSchema), s.lazy(() => blankEnumSchema), s.unknown()]),
  );
