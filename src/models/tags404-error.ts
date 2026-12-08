import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tags404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tags404ErrorSchema: Schema<Tags404Error> = s.object<Tags404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
