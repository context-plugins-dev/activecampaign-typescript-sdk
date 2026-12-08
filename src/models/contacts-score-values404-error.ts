import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsScoreValues404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsScoreValues404ErrorSchema: Schema<ContactsScoreValues404Error> =
  s.object<ContactsScoreValues404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
