import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactAutomations403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomations403ErrorSchema: Schema<ContactAutomations403Error> =
  s.object<ContactAutomations403Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
