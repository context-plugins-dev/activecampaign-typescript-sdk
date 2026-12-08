import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldOptionBulk422Error = {
  errors?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionBulk422ErrorSchema: Schema<FieldOptionBulk422Error> =
  s.object<FieldOptionBulk422Error>(
    {
      errors: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
