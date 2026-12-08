import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scoreSchema, type Score } from "./score.js";

export type ScoresResponse = {
  score?: Score;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scoresResponseSchema: Schema<ScoresResponse> = s.object<ScoresResponse>(
  {
    score: s.optional(s.lazy(() => scoreSchema)),
  },
  { additionalProperties: s.json() },
);
