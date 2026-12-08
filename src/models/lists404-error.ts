import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Lists404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lists404ErrorSchema: Schema<Lists404Error> = s.object<Lists404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
