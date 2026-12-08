import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Groups403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groups403ErrorSchema: Schema<Groups403Error> = s.object<Groups403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
