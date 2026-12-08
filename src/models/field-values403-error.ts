import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldValues403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValues403ErrorSchema: Schema<FieldValues403Error> = s.object<FieldValues403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
