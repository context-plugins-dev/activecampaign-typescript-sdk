import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scores404ErrorRetrieveAScore = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scores404ErrorRetrieveAScoreSchema: Schema<Scores404ErrorRetrieveAScore> =
  s.object<Scores404ErrorRetrieveAScore>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
