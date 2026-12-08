import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3CampaignsApi = {
  user?: string;
  automation?: string;
  campaignMessage?: string;
  campaignMessages?: string;
  links?: string;
  campaignLists?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3CampaignsApiSchema: Schema<LinksActiveCampaignApiV3CampaignsApi> =
  s.object<LinksActiveCampaignApiV3CampaignsApi>(
    {
      user: s.optional(s.string()),
      automation: s.optional(s.string()),
      campaignMessage: s.optional(s.string()),
      campaignMessages: s.optional(s.string()),
      links: s.optional(s.string()),
      campaignLists: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
