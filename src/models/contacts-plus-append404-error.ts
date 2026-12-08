import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsPlusAppend404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsPlusAppend404ErrorSchema: Schema<ContactsPlusAppend404Error> =
  s.object<ContactsPlusAppend404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
