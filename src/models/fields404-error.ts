import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Fields404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fields404ErrorSchema: Schema<Fields404Error> = s.object<Fields404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
