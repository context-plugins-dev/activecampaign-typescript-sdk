import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactAutomations404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactAutomations404ErrorSchema: Schema<ContactsContactAutomations404Error> =
  s.object<ContactsContactAutomations404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
