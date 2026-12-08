import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsFieldValues404ErrorRetrieveContactFieldValues = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsFieldValues404ErrorRetrieveContactFieldValuesSchema: Schema<ContactsFieldValues404ErrorRetrieveContactFieldValues> =
  s.object<ContactsFieldValues404ErrorRetrieveContactFieldValues>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
