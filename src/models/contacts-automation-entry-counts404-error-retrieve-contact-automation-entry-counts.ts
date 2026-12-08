import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCountsSchema: Schema<ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts> =
  s.object<ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
