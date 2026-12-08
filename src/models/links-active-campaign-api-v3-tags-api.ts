import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3TagsApi = {
  contactGoalTags?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3TagsApiSchema: Schema<LinksActiveCampaignApiV3TagsApi> =
  s.object<LinksActiveCampaignApiV3TagsApi>(
    {
      contactGoalTags: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
