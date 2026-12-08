import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FiltersSentiment = {
  _1: "1",
  _2Or3: "2 or 3",
} as const;
export type FiltersSentiment = (typeof FiltersSentiment)[keyof typeof FiltersSentiment] | (string & {});

export const filtersSentimentSchema: EnumSchema<FiltersSentiment> =
  s.enumOf<FiltersSentiment>(FiltersSentiment);
