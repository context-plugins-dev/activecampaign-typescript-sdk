import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountContacts404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContacts404ErrorSchema: Schema<AccountContacts404Error> =
  s.object<AccountContacts404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
