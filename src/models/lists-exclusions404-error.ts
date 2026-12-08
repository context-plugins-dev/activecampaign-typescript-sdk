import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListsExclusions404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsExclusions404ErrorSchema: Schema<ListsExclusions404Error> =
  s.object<ListsExclusions404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
