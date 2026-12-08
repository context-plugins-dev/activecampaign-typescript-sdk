import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsAutomationEntryCounts404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsAutomationEntryCounts404ErrorSchema: Schema<ContactsAutomationEntryCounts404Error> =
  s.object<ContactsAutomationEntryCounts404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
