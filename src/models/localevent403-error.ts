import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Localevent403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localevent403ErrorSchema: Schema<Localevent403Error> = s.object<Localevent403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
