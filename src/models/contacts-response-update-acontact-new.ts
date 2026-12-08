import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactContactsResponseUpdateAContactNewSchema,
  type ContactContactsResponseUpdateAContactNew,
} from "./contact-contacts-response-update-acontact-new.js";
import { fieldValueSchema, type FieldValue } from "./field-value.js";

export type ContactsResponseUpdateAContactNew = {
  fieldValues?: FieldValue[];
  contact?: ContactContactsResponseUpdateAContactNew;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsResponseUpdateAContactNewSchema: Schema<ContactsResponseUpdateAContactNew> =
  s.object<ContactsResponseUpdateAContactNew>(
    {
      fieldValues: s.optional(s.array(s.lazy(() => fieldValueSchema))),
      contact: s.optional(s.lazy(() => contactContactsResponseUpdateAContactNewSchema)),
    },
    { additionalProperties: s.json() },
  );
