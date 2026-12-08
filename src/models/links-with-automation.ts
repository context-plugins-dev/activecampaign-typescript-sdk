import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksWithAutomation = {
  automation?: string;
  contact?: string;
  contactGoals?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksWithAutomationSchema: Schema<LinksWithAutomation> = s.object<LinksWithAutomation>(
  {
    automation: s.optional(s.string()),
    contact: s.optional(s.string()),
    contactGoals: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
