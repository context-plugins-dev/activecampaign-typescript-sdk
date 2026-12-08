import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Personalizations404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizations404ErrorSchema: Schema<Personalizations404Error> =
  s.object<Personalizations404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
