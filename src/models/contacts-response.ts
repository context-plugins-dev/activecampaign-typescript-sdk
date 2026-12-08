import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactContactsResponseSchema, type ContactContactsResponse } from "./contact-contacts-response.js";
import { fieldValueSchema, type FieldValue } from "./field-value.js";

export type ContactsResponse = {
  fieldValues?: FieldValue[];
  contact?: ContactContactsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsResponseSchema: Schema<ContactsResponse> = s.object<ContactsResponse>(
  {
    fieldValues: s.optional(s.array(s.lazy(() => fieldValueSchema))),
    contact: s.optional(s.lazy(() => contactContactsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
