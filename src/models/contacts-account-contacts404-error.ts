import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsAccountContacts404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsAccountContacts404ErrorSchema: Schema<ContactsAccountContacts404Error> =
  s.object<ContactsAccountContacts404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
