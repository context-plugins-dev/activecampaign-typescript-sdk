import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsNotes404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsNotes404ErrorSchema: Schema<ContactsNotes404Error> = s.object<ContactsNotes404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
