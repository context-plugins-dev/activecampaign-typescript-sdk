import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3OtherApi = {
  customers?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3OtherApiSchema: Schema<LinksActiveCampaignApiV3OtherApi> =
  s.object<LinksActiveCampaignApiV3OtherApi>(
    {
      customers: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
