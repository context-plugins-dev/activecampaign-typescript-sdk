import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsFieldValues404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsFieldValues404ErrorSchema: Schema<ContactsFieldValues404Error> =
  s.object<ContactsFieldValues404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
