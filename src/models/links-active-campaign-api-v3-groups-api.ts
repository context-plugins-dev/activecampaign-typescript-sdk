import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3GroupsApi = {
  groupDefinition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3GroupsApiSchema: Schema<LinksActiveCampaignApiV3GroupsApi> =
  s.object<LinksActiveCampaignApiV3GroupsApi>(
    {
      groupDefinition: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
