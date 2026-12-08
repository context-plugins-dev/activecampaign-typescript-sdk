import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldWithValue = {
  /** id of the field */
  id?: string;
  /** Data type, appropriate for the field */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldWithValueSchema: Schema<FieldWithValue> = s.object<FieldWithValue>(
  {
    id: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
