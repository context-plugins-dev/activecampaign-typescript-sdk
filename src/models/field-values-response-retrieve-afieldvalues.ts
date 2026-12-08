import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldValueFieldValuesResponseRetrieveAFieldvaluesSchema,
  type FieldValueFieldValuesResponseRetrieveAFieldvalues,
} from "./field-value-field-values-response-retrieve-afieldvalues.js";

export type FieldValuesResponseRetrieveAFieldvalues = {
  fieldValue?: FieldValueFieldValuesResponseRetrieveAFieldvalues;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValuesResponseRetrieveAFieldvaluesSchema: Schema<FieldValuesResponseRetrieveAFieldvalues> =
  s.object<FieldValuesResponseRetrieveAFieldvalues>(
    {
      fieldValue: s.optional(s.lazy(() => fieldValueFieldValuesResponseRetrieveAFieldvaluesSchema)),
    },
    { additionalProperties: s.json() },
  );
