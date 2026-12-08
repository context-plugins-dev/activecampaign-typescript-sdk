import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksContactAutomation = {
  automation?: string;
  contact?: string;
  contactGoals?: string;
  automationLogs?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksContactAutomationSchema: Schema<LinksContactAutomation> = s.object<LinksContactAutomation>(
  {
    automation: s.optional(s.string()),
    contact: s.optional(s.string()),
    contactGoals: s.optional(s.string()),
    automationLogs: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
