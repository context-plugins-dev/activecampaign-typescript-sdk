import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactDeals404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactDeals404ErrorSchema: Schema<ContactsContactDeals404Error> =
  s.object<ContactsContactDeals404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
