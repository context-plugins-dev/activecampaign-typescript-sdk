import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFieldValuesResponseSchema,
  type ContactFieldValuesResponse,
} from "./contact-field-values-response.js";
import { fieldValueWithCdateSchema, type FieldValueWithCdate } from "./field-value-with-cdate.js";

export type FieldValuesResponseUpdateACustomFieldValueForContact = {
  contacts?: ContactFieldValuesResponse[];
  fieldValue?: FieldValueWithCdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValuesResponseUpdateACustomFieldValueForContactSchema: Schema<FieldValuesResponseUpdateACustomFieldValueForContact> =
  s.object<FieldValuesResponseUpdateACustomFieldValueForContact>(
    {
      contacts: s.optional(s.array(s.lazy(() => contactFieldValuesResponseSchema))),
      fieldValue: s.optional(s.lazy(() => fieldValueWithCdateSchema)),
    },
    { additionalProperties: s.json() },
  );
