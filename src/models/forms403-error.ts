import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Forms403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forms403ErrorSchema: Schema<Forms403Error> = s.object<Forms403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
