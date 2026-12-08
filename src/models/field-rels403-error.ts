import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldRels403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldRels403ErrorSchema: Schema<FieldRels403Error> = s.object<FieldRels403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
