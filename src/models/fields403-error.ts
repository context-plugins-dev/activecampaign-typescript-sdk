import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Fields403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fields403ErrorSchema: Schema<Fields403Error> = s.object<Fields403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
