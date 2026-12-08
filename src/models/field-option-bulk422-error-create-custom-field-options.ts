import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldOptionBulk422ErrorCreateCustomFieldOptions = {
  errors?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionBulk422ErrorCreateCustomFieldOptionsSchema: Schema<FieldOptionBulk422ErrorCreateCustomFieldOptions> =
  s.object<FieldOptionBulk422ErrorCreateCustomFieldOptions>(
    {
      errors: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
