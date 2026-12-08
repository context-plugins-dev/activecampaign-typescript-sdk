import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksScoreValue = {
  score?: string;
  contact?: string;
  deal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksScoreValueSchema: Schema<LinksScoreValue> = s.object<LinksScoreValue>(
  {
    score: s.optional(s.string()),
    contact: s.optional(s.string()),
    deal: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
