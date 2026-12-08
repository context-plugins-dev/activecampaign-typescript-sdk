import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Groups403ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groups403ErrorModelSchema: Schema<Groups403ErrorModel> = s.object<Groups403ErrorModel>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
