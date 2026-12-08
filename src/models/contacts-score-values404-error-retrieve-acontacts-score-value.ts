import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsScoreValues404ErrorRetrieveAContactsScoreValue = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsScoreValues404ErrorRetrieveAContactsScoreValueSchema: Schema<ContactsScoreValues404ErrorRetrieveAContactsScoreValue> =
  s.object<ContactsScoreValues404ErrorRetrieveAContactsScoreValue>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
