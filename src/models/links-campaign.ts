import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksCampaign = {
  user?: string;
  automation?: string;
  campaignMessage?: string;
  links?: string;
  aggregateRevenues?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksCampaignSchema: Schema<LinksCampaign> = s.object<LinksCampaign>(
  {
    user: s.optional(s.string()),
    automation: s.optional(s.string()),
    campaignMessage: s.optional(s.string()),
    links: s.optional(s.string()),
    aggregateRevenues: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
