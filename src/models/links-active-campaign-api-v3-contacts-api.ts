import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3ContactsApi = {
  owner?: string;
  field?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3ContactsApiSchema: Schema<LinksActiveCampaignApiV3ContactsApi> =
  s.object<LinksActiveCampaignApiV3ContactsApi>(
    {
      owner: s.optional(s.string()),
      field: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
