import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsOrganization404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsOrganization404ErrorSchema: Schema<ContactsOrganization404Error> =
  s.object<ContactsOrganization404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
