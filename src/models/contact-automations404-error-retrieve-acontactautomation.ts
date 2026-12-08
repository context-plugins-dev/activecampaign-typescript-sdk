import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactAutomations404ErrorRetrieveAContactautomation = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomations404ErrorRetrieveAContactautomationSchema: Schema<ContactAutomations404ErrorRetrieveAContactautomation> =
  s.object<ContactAutomations404ErrorRetrieveAContactautomation>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
