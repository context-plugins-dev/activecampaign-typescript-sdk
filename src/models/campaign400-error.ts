import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Campaign400Error = {
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaign400ErrorSchema: Schema<Campaign400Error> = s.object<Campaign400Error>(
  {
    errors: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
