import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldFieldsResponseUpdateAFieldSchema,
  type FieldFieldsResponseUpdateAField,
} from "./field-fields-response-update-afield.js";

export type FieldsResponseUpdateAField = {
  field?: FieldFieldsResponseUpdateAField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldsResponseUpdateAFieldSchema: Schema<FieldsResponseUpdateAField> =
  s.object<FieldsResponseUpdateAField>(
    {
      field: s.optional(s.lazy(() => fieldFieldsResponseUpdateAFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
