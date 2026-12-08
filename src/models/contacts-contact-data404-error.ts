import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactData404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactData404ErrorSchema: Schema<ContactsContactData404Error> =
  s.object<ContactsContactData404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
