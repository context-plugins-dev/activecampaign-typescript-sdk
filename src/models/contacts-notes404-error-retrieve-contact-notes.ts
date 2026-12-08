import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsNotes404ErrorRetrieveContactNotes = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsNotes404ErrorRetrieveContactNotesSchema: Schema<ContactsNotes404ErrorRetrieveContactNotes> =
  s.object<ContactsNotes404ErrorRetrieveContactNotes>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
