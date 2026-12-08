import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3ListsApi = {
  contactGoalLists?: string;
  user?: string;
  addressLists?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3ListsApiSchema: Schema<LinksActiveCampaignApiV3ListsApi> =
  s.object<LinksActiveCampaignApiV3ListsApi>(
    {
      contactGoalLists: s.optional(s.string()),
      user: s.optional(s.string()),
      addressLists: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
