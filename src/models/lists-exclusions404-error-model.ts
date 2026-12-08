import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListsExclusions404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsExclusions404ErrorModelSchema: Schema<ListsExclusions404ErrorModel> =
  s.object<ListsExclusions404ErrorModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
