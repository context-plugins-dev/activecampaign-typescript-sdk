import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactGoals404ErrorRetrieveContactGoals = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactGoals404ErrorRetrieveContactGoalsSchema: Schema<ContactsContactGoals404ErrorRetrieveContactGoals> =
  s.object<ContactsContactGoals404ErrorRetrieveContactGoals>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
