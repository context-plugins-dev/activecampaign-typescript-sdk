import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldValueContactsFieldValuesResponseSchema,
  type FieldValueContactsFieldValuesResponse,
} from "./field-value-contacts-field-values-response.js";

export type ContactsFieldValuesResponse = {
  fieldValues?: FieldValueContactsFieldValuesResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsFieldValuesResponseSchema: Schema<ContactsFieldValuesResponse> =
  s.object<ContactsFieldValuesResponse>(
    {
      fieldValues: s.optional(s.array(s.lazy(() => fieldValueContactsFieldValuesResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
