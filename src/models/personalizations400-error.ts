import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Personalizations400Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizations400ErrorSchema: Schema<Personalizations400Error> =
  s.object<Personalizations400Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
