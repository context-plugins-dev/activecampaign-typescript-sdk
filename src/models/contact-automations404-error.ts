import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactAutomations404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomations404ErrorSchema: Schema<ContactAutomations404Error> =
  s.object<ContactAutomations404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
