import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksScoreValueSchema, type LinksScoreValue } from "./links-score-value.js";

export type ScoreValue = {
  score?: string;
  contact?: string;
  deal?: unknown;
  cdate?: string;
  mdate?: string;
  scoreValue?: string;
  links?: LinksScoreValue;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scoreValueSchema: Schema<ScoreValue> = s.object<ScoreValue>(
  {
    score: s.optional(s.string()),
    contact: s.optional(s.string()),
    deal: s.optional(s.unknown()),
    cdate: s.optional(s.string()),
    mdate: s.optional(s.string()),
    scoreValue: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksScoreValueSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
