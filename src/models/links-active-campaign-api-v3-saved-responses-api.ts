import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3SavedResponsesApi = {
  user?: string;
  savedResponseCategorySavedResponse?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3SavedResponsesApiSchema: Schema<LinksActiveCampaignApiV3SavedResponsesApi> =
  s.object<LinksActiveCampaignApiV3SavedResponsesApi>(
    {
      user: s.optional(s.string()),
      savedResponseCategorySavedResponse: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
