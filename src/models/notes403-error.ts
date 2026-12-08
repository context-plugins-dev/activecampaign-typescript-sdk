import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Notes403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notes403ErrorSchema: Schema<Notes403Error> = s.object<Notes403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
