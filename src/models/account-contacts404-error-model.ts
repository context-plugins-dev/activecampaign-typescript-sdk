import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountContacts404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContacts404ErrorModelSchema: Schema<AccountContacts404ErrorModel> =
  s.object<AccountContacts404ErrorModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
