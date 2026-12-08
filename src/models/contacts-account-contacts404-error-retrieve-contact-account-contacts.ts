import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsAccountContacts404ErrorRetrieveContactAccountContacts = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsAccountContacts404ErrorRetrieveContactAccountContactsSchema: Schema<ContactsAccountContacts404ErrorRetrieveContactAccountContacts> =
  s.object<ContactsAccountContacts404ErrorRetrieveContactAccountContacts>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
