import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactData404ErrorRetrieveContactData = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactData404ErrorRetrieveContactDataSchema: Schema<ContactsContactData404ErrorRetrieveContactData> =
  s.object<ContactsContactData404ErrorRetrieveContactData>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
