import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksAutomation = {
  campaigns?: string;
  contactGoals?: string;
  contactAutomations?: string;
  blocks?: string;
  goals?: string;
  sms?: string;
  sitemessages?: string;
  triggers?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksAutomationSchema: Schema<LinksAutomation> = s.object<LinksAutomation>(
  {
    campaigns: s.optional(s.string()),
    contactGoals: s.optional(s.string()),
    contactAutomations: s.optional(s.string()),
    blocks: s.optional(s.string()),
    goals: s.optional(s.string()),
    sms: s.optional(s.string()),
    sitemessages: s.optional(s.string()),
    triggers: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
