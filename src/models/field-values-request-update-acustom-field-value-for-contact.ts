import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldValueFieldValuesRequestSchema,
  type FieldValueFieldValuesRequest,
} from "./field-value-field-values-request.js";

export type FieldValuesRequestUpdateACustomFieldValueForContact = {
  fieldValue?: FieldValueFieldValuesRequest;
  /**
   * If true, this will populate the missing required fields for this contact with default values
   *
   * @default false
   */
  useDefaults?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValuesRequestUpdateACustomFieldValueForContactSchema: Schema<FieldValuesRequestUpdateACustomFieldValueForContact> =
  s.object<FieldValuesRequestUpdateACustomFieldValueForContact>(
    {
      fieldValue: s.optional(s.lazy(() => fieldValueFieldValuesRequestSchema)),
      useDefaults: s.defaulted(s.boolean(), false),
    },
    { additionalProperties: s.json() },
  );
