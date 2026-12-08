import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Labels = {
  singular?: string;
  plural?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const labelsSchema: Schema<Labels> = s.object<Labels>(
  {
    singular: s.optional(s.string()),
    plural: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
