import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListsExclusions403ErrorUpdateAnExclusion = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsExclusions403ErrorUpdateAnExclusionSchema: Schema<ListsExclusions403ErrorUpdateAnExclusion> =
  s.object<ListsExclusions403ErrorUpdateAnExclusion>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
