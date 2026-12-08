import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountCustomFieldDataResponseDeleteACustomFieldValue = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataResponseDeleteACustomFieldValueSchema: Schema<AccountCustomFieldDataResponseDeleteACustomFieldValue> =
  s.object<AccountCustomFieldDataResponseDeleteACustomFieldValue>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
