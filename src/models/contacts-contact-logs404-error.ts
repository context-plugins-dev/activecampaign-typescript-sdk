import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactLogs404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactLogs404ErrorSchema: Schema<ContactsContactLogs404Error> =
  s.object<ContactsContactLogs404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
