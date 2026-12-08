import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Configs404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configs404ErrorSchema: Schema<Configs404Error> = s.object<Configs404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
