import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sentiment of the outcome. Only three values are currently allowed. */
export const Sentiment = {
  Positive: "Positive",
  Neutral: "Neutral",
  OrNegative: "or Negative",
} as const;
export type Sentiment = (typeof Sentiment)[keyof typeof Sentiment] | (string & {});

export const sentimentSchema: EnumSchema<Sentiment> = s.enumOf<Sentiment>(Sentiment);
