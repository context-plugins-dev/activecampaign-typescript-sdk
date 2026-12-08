import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactAutomations404ErrorListAllContactautomationsForContact = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactAutomations404ErrorListAllContactautomationsForContactSchema: Schema<ContactsContactAutomations404ErrorListAllContactautomationsForContact> =
  s.object<ContactsContactAutomations404ErrorListAllContactautomationsForContact>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
