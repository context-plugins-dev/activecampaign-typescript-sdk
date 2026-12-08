import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldValueFieldValuesRequest = {
  /** ID of the contact whose field value you're updating */
  contact: string;
  /** ID of the custom field whose value you're updating for the contact */
  field: string;
  /** Value for the field that you're updating */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueFieldValuesRequestSchema: Schema<FieldValueFieldValuesRequest> =
  s.object<FieldValueFieldValuesRequest>(
    {
      contact: s.string(),
      field: s.string(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
