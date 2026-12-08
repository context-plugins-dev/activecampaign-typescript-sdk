import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactGoals404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactGoals404ErrorSchema: Schema<ContactsContactGoals404Error> =
  s.object<ContactsContactGoals404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
