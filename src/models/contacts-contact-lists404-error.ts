import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactLists404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactLists404ErrorSchema: Schema<ContactsContactLists404Error> =
  s.object<ContactsContactLists404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
