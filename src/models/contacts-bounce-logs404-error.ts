import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsBounceLogs404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsBounceLogs404ErrorSchema: Schema<ContactsBounceLogs404Error> =
  s.object<ContactsBounceLogs404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
